/**
 * Daily Fun Fact Automation Script — Node.js / GitHub Actions Edition
 * Version: 6.0.2
 * 
 * Runs nightly at midnight via GitHub Actions to generate a daily fun fact.
 * Completely eliminates Google Apps Script UrlFetch rate limits!
 */

const fs = require('fs');
const path = require('path');

const DEFAULT_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbx-ScHQpiyp32-UO1zA3IggKjWP4UmZXn8A4Jch9UnSwLqrmHvj_81eDMQRkVc-mHQ/exec";

const TOPIC_AREAS = [
  "Deep Ocean Biology & Bioluminescence",
  "Quantum Physics & Particle Science",
  "Volcanology & Geological Wonders",
  "Meteorology & Extreme Weather",
  "Entomology & Insect Behavior",
  "Mycology & Fungi Facts",
  "Botany & Carnivorous Plants",
  "Genetics & DNA Discoveries",
  "Paleontology & Prehistoric Life",
  "Astronomy & Exoplanets",
  "Black Holes & Neutron Stars",
  "Mars & Planetary Exploration",
  "Ancient Calendars & Timekeeping",
  "Ancient History & Archaeology",
  "Medieval Engineering & Castles",
  "Ancient Rome & Greece",
  "Viking Age & Norse Myths",
  "Cold War Secrets & Spy Tech",
  "Ancient Egypt & Pharaohs",
  "Aztec & Mayan Civilizations",
  "Silk Road & Trade History",
  "Neuroscience & Brain Quirks",
  "Sleep Science & Dreams",
  "Human Senses & Perception",
  "Psychology & Optical Illusions",
  "Medicine & Surgery History",
  "Food Chemistry & Culinary Trivia",
  "Linguistics & Word Origins",
  "Art History & Famous Forgeries",
  "Music Theory & Instrument Origins",
  "Film History & Silent Movies",
  "World Architecture & Megastructures",
  "Aviation & Air Travel History",
  "Cryptography & Code Breaking",
  "Sports World Records & Oddities",
  "Mathematics & Number Theory",
  "Deep Sea Hydrothermal Vents & Extremophiles",
  "Biomimicry & Nature-Inspired Inventions",
  "Microbiology & Tardigrades",
  "Antarctic & Arctic Exploration",
  "Unusual Bridges, Tunnels & Canals",
  "Optical Physics & Rare Atmospheric Phenomena",
  "Ancient Trade Currencies & Minting",
  "Unusual Island Ecosystems & Endemic Species",
  "Spacecraft Engineering & Orbital Mechanics",
  "Forensic Science Milestones",
  "Volcanic Islands & Undersea Mountains",
  "Historical Maps & Cartography Quirks"
];

const MODELS_TO_TRY = [
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
  "gemini-3.8-flash",
  "gemini-flash-lite-latest"
];

const AI_TELEMETRY_BASE_URL = process.env.AI_TELEMETRY_URL || "https://wos-dashboard-38d4c-default-rtdb.firebaseio.com/bot_status/ai_projects_status/funfact_tracker.json";
const FIREBASE_AUTH_TOKEN = (process.env.FIREBASE_AUTH_TOKEN || "").trim();

function getPstDateAndReset() {
  const now = new Date();
  const datePst = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Los_Angeles",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(now);
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  }).formatToParts(now);
  const map = {};
  parts.forEach(p => { map[p.type] = parseInt(p.value, 10); });
  const h = map.hour === 24 ? 0 : (map.hour || 0);
  const elapsed = h * 3600 + (map.minute || 0) * 60 + (map.second || 0);
  const timePst = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  }).format(now);
  return { datePst, resetInSec: Math.max(0, 86400 - elapsed), timePst };
}

function reportGeminiProjectUsage(modelName, status, is429) {
  return (async () => {
    try {
      // Fail-closed guard: skip telemetry completely unless FIREBASE_AUTH_TOKEN is configured via env
      if (!FIREBASE_AUTH_TOKEN) {
        return;
      }
      const telemetryUrl = `${AI_TELEMETRY_BASE_URL}?auth=${encodeURIComponent(FIREBASE_AUTH_TOKEN)}`;
      const { datePst, resetInSec, timePst } = getPstDateAndReset();
      const short = String(modelName || "gemini")
        .replace(/^models\//i, "")
        .replace(/^gemini-/i, "")
        .replace(/-flash-lite/i, "-lite")
        .replace(/-preview$/i, "");
      const dailyLimit = short.includes("lite") ? 500 : (short.includes("pro") ? 100 : 500);

      let existing = null;
      try {
        const gRes = await fetch(telemetryUrl, { signal: AbortSignal.timeout(3000) });
        if (gRes && gRes.ok) {
          const parsed = await gRes.json();
          if (parsed && typeof parsed === "object") existing = parsed;
        }
      } catch (_) {}

      const isSameDay = existing && existing.date_pst === datePst;
      const models = isSameDay && Array.isArray(existing.models) ? existing.models.map(m => ({ ...m })) : [];
      let totalOk = isSameDay ? (Number(existing.total_ok) || 0) : 0;
      let total429 = isSameDay ? (Number(existing.total_429) || 0) : 0;

      let entry = models.find(m => m.name === modelName || m.short === short);
      if (!entry) {
        entry = { name: modelName, short, ok: 0, daily_limit: dailyLimit, err429: 0, first429At: "", status: "STANDBY" };
        models.push(entry);
      }

      const okHit = !is429 && Number(status) >= 200 && Number(status) < 300;
      if (okHit) {
        totalOk += 1;
        entry.ok = (Number(entry.ok) || 0) + 1;
        entry.status = "ONLINE";
      } else if (is429 || Number(status) === 429) {
        total429 += 1;
        entry.err429 = (Number(entry.err429) || 0) + 1;
        if (!entry.first429At) entry.first429At = timePst;
        entry.status = "429 QUOTA";
      } else if (!entry.status) {
        entry.status = "STANDBY";
      }

      const dailyCap = 1020;
      const projStatus = (is429 || Number(status) === 429 || (totalOk >= dailyCap && total429 > 0))
        ? "429 QUOTA"
        : (okHit ? "ONLINE" : (totalOk > 0 ? "IDLE" : "STANDBY"));

      const payload = {
        project_id: "funfact_tracker",
        display_name: "FunFact Tracker",
        subtitle: "Daily Fun Fact Automation",
        key_suffix: process.env.GEMINI_API_KEY ? "configured" : "unset",
        daily_cap: dailyCap,
        date_pst: datePst,
        total_ok: totalOk,
        total_429: total429,
        status: projStatus,
        active_model: modelName,
        quota_cooldown_sec: (is429 || Number(status) === 429) ? 300 : 0,
        reset_in_sec: resetInSec,
        updatedAt: Date.now(),
        models
      };

      await fetch(telemetryUrl, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(3000)
      });
    } catch (_) {
      // Fail-safe: never interrupt fun fact automation
    }
  })();
}

// Helper: Normalize text with number normalization
function normalizeText(text) {
  if (!text) return "";
  let clean = text
    .toLowerCase()
    .replace(/[^\w\s]/gi, "")
    .replace(/\s+/g, " ")
    .trim();

  const numMap = {
    "zero": "0", "one": "1", "two": "2", "three": "3", "four": "4",
    "five": "5", "six": "6", "seven": "7", "eight": "8", "nine": "9",
    "ten": "10", "twenty": "20", "thirty": "30", "forty": "40",
    "fifty": "50", "sixty": "60", "seventy": "70", "eighty": "80",
    "ninety": "90", "hundred": "100", "thousand": "1000", "million": "1000000"
  };
  return clean.split(" ").map(w => numMap[w] || w).join(" ");
}

// Helper: Minimal English stemmer
function stemWord(word) {
  if (!word || word.length < 4) return word;
  if (word.endsWith("iness")) return word.slice(0, -5) + "y";
  if (word.endsWith("ness"))  return word.slice(0, -4);
  if (word.endsWith("ment"))  return word.slice(0, -4);
  if (word.endsWith("tion"))  return word.slice(0, -4);
  if (word.endsWith("able"))  return word.slice(0, -4);
  if (word.endsWith("ible"))  return word.slice(0, -4);
  if (word.endsWith("ing"))   return word.length > 6 ? word.slice(0, -3) : word;
  if (word.endsWith("ied"))   return word.slice(0, -3) + "y";
  if (word.endsWith("ies"))   return word.slice(0, -3) + "y";
  if (word.endsWith("ed"))    return word.length > 5 ? word.slice(0, -2) : word;
  if (word.endsWith("ly"))    return word.slice(0, -2);
  if (word.endsWith("er"))    return word.length > 5 ? word.slice(0, -2) : word;
  if (word.endsWith("est"))   return word.length > 5 ? word.slice(0, -3) : word;
  if (word.endsWith("es"))    return word.slice(0, -2);
  if (word.endsWith("s"))     return word.length > 4 ? word.slice(0, -1) : word;
  return word;
}

// Helper: Keyword extraction
function extractKeywords(text) {
  const stopWords = new Set([
    "a", "an", "the", "and", "or", "but", "in", "on", "at", "to", "for", "with",
    "by", "about", "against", "between", "into", "through", "during", "before",
    "after", "above", "below", "from", "up", "down", "in", "out", "of", "off",
    "over", "under", "again", "further", "then", "once", "here", "there", "when",
    "where", "why", "how", "all", "any", "both", "each", "few", "more", "most",
    "other", "some", "such", "no", "nor", "not", "only", "own", "same", "so",
    "than", "too", "very", "s", "t", "can", "will", "just", "don", "should", "now",
    "is", "are", "was", "were", "be", "been", "being", "have", "has", "had", "do",
    "does", "did", "fact", "did", "you", "know", "that", "this", "these", "those",
    "funfact", "dailyfact", "they", "them", "their", "it", "its", "make", "makes", "making"
  ]);
  const words = normalizeText(text).split(" ");
  const stemmed = words
    .filter(w => w.length > 2 && !stopWords.has(w))
    .map(w => stemWord(w));
  return Array.from(new Set(stemmed));
}

// Helper: Levenshtein similarity
function calculateLevenshteinSimilarity(s1, s2) {
  if (s1 === s2) return 1.0;
  if (!s1 || !s2) return 0.0;
  const len1 = s1.length;
  const len2 = s2.length;
  const track = Array(len2 + 1).fill(null).map(() => Array(len1 + 1).fill(null));
  for (let i = 0; i <= len1; i += 1) track[0][i] = i;
  for (let j = 0; j <= len2; j += 1) track[j][0] = j;
  for (let j = 1; j <= len2; j += 1) {
    for (let i = 1; i <= len1; i += 1) {
      const indicator = s1[i - 1] === s2[j - 1] ? 0 : 1;
      track[j][i] = Math.min(
        track[j][i - 1] + 1,
        track[j - 1][i] + 1,
        track[j - 1][i - 1] + indicator
      );
    }
  }
  const distance = track[len2][len1];
  const maxLen = Math.max(len1, len2);
  return 1 - (distance / maxLen);
}

// Helper: Jaccard overlap
function calculateJaccardOverlap(arr1, arr2) {
  if (!arr1 || !arr2 || arr1.length === 0 || arr2.length === 0) return 0.0;
  const set1 = new Set(arr1);
  const set2 = new Set(arr2);
  let intersectionCount = 0;
  set1.forEach(item => {
    if (set2.has(item)) intersectionCount++;
  });
  const unionCount = new Set([...set1, ...set2]).size;
  return unionCount === 0 ? 0.0 : intersectionCount / unionCount;
}

// Helper: Build Inverted Keyword Index
function buildKeywordIndex(facts) {
  const index = new Map();
  if (!facts || !Array.isArray(facts)) return index;
  for (let i = 0; i < facts.length; i++) {
    const item = facts[i];
    if (!item) continue;
    const combinedText = `${item.factText || ""} ${Array.isArray(item.keywords) ? item.keywords.join(" ") : (item.keywords || "")}`;
    const kws = extractKeywords(combinedText);
    for (let j = 0; j < kws.length; j++) {
      const kw = kws[j];
      if (!index.has(kw)) index.set(kw, []);
      index.get(kw).push(i);
    }
  }
  return index;
}

// Duplicate checker with optional inverted keyword index pre-filtering
function checkDuplicate(targetFact, existingFacts, prebuiltIndex) {
  if (!existingFacts || existingFacts.length === 0) {
    return { isDuplicate: false, similarityScore: 0 };
  }
  const cleanTarget = normalizeText(targetFact);
  const targetKeywords = extractKeywords(targetFact);
  if (!cleanTarget) {
    return { isDuplicate: false, similarityScore: 0 };
  }

  // Pre-filter candidate items using Inverted Keyword Index
  let candidateIndices = null;
  if (prebuiltIndex) {
    const candidateSet = new Set();
    for (const kw of targetKeywords) {
      const matches = prebuiltIndex.get ? prebuiltIndex.get(kw) : prebuiltIndex[kw];
      if (matches && Array.isArray(matches)) {
        for (const idx of matches) candidateSet.add(idx);
      }
    }
    candidateIndices = candidateSet;
  }

  let maxScore = 0;
  let bestMatch = null;

  for (let i = 0; i < existingFacts.length; i++) {
    const item = existingFacts[i];
    const cleanItem = normalizeText(item.factText);

    // Exact match
    if (cleanTarget === cleanItem) {
      return { isDuplicate: true, similarityScore: 1.0, highestMatch: item };
    }

    // Skip Levenshtein matrix calculation if no keyword overlap exists
    if (candidateIndices && !candidateIndices.has(i)) {
      continue;
    }

    const levScore = calculateLevenshteinSimilarity(cleanTarget, cleanItem);
    const itemKeywords = extractKeywords(item.factText);
    const jaccardScore = calculateJaccardOverlap(targetKeywords, itemKeywords);

    // Tier 4: Core Topic Overlap (Count of matching stemmed keywords)
    let matchingKeywordCount = 0;
    const targetSet = new Set(targetKeywords);
    itemKeywords.forEach(k => {
      if (targetSet.has(k)) matchingKeywordCount++;
    });

    let combinedScore = Math.max(levScore, jaccardScore);
    if (matchingKeywordCount >= 3) {
      const densityScore = matchingKeywordCount / Math.min(targetKeywords.length, itemKeywords.length);
      combinedScore = Math.max(combinedScore, 0.55 + (densityScore * 0.45));
    } else if (matchingKeywordCount === 2) {
      const densityScore = matchingKeywordCount / Math.min(targetKeywords.length, itemKeywords.length);
      if (densityScore >= 0.40) {
        combinedScore = Math.max(combinedScore, 0.50 + (densityScore * 0.40));
      }
    }

    if (combinedScore > maxScore) {
      maxScore = combinedScore;
      bestMatch = item;
    }
  }
  const threshold = 0.50;
  return {
    isDuplicate: maxScore >= threshold,
    similarityScore: parseFloat(maxScore.toFixed(3)),
    highestMatch: bestMatch
  };
}

async function runAutomation() {
  console.log("🚀 Starting Daily Fun Fact Automation (GitHub Actions / Node.js)");
  const webAppUrl = process.env.WEB_APP_URL || DEFAULT_WEB_APP_URL;

  // Step 1: Load baseline historical facts from local data/facts.json
  let existingFacts = [];
  const localFactsPath = path.join(__dirname, '..', 'data', 'facts.json');
  try {
    if (fs.existsSync(localFactsPath)) {
      const localData = JSON.parse(fs.readFileSync(localFactsPath, 'utf8'));
      if (Array.isArray(localData) && localData.length > 0) {
        existingFacts = localData;
        console.log(`📂 Loaded ${existingFacts.length} baseline facts from local data/facts.json.`);
      }
    }
  } catch (err) {
    console.log(`Notice reading local facts.json: ${err.message}`);
  }

  // Then try to fetch any fresh online facts from Web App safely
  console.log(`📡 Fetching latest facts from Web App: ${webAppUrl}...`);
  try {
    const factsRes = await fetch(`${webAppUrl}?action=getFacts`);
    const resText = await factsRes.text();
    if (resText.trim().startsWith("{") || resText.trim().startsWith("[")) {
      const factsData = JSON.parse(resText);
      if (factsData.success && Array.isArray(factsData.facts) && factsData.facts.length > 0) {
        // Merge without duplicates based on factText
        const knownTexts = new Set(existingFacts.map(f => normalizeText(f.factText)));
        for (const f of factsData.facts) {
          if (!knownTexts.has(normalizeText(f.factText))) {
            existingFacts.push(f);
            knownTexts.add(normalizeText(f.factText));
          }
        }
        console.log(`✅ Synced with Google Sheet! Total facts database: ${existingFacts.length}.`);
      }
    } else {
      console.log("ℹ️ Web App returned HTML (Google Sign-in redirect). Using local facts database.");
    }

    // Also fetch Duplicates Archive explicitly to guarantee complete coverage
    try {
      const archRes = await fetch(`${webAppUrl}?action=getArchive`);
      const archText = await archRes.text();
      if (archText.trim().startsWith("{") || archText.trim().startsWith("[")) {
        const archData = JSON.parse(archText);
        if (archData.success && Array.isArray(archData.archive)) {
          const knownTexts = new Set(existingFacts.map(f => normalizeText(f.factText)));
          for (const af of archData.archive) {
            if (af.factText && !knownTexts.has(normalizeText(af.factText))) {
              existingFacts.push({
                id: af.id,
                date: af.dateArchived || af.date,
                factText: af.factText,
                category: af.category || "General",
                keywords: extractKeywords(af.factText),
                similarityScore: af.score || 1.0,
                status: "Duplicate (Flagged)",
                repeatCount: af.repeatCount || 1,
                keepNoteId: "",
                source: af.source || "Duplicates Archive"
              });
              knownTexts.add(normalizeText(af.factText));
            }
          }
          console.log(`📦 Synced with Duplicates Archive! Total unique records: ${existingFacts.length}.`);
        }
      }
    } catch (archErr) {
      console.log(`Note fetching archive: ${archErr.message}`);
    }
  } catch (err) {
    console.log(`⚠️ Note fetching existing facts: ${err.message}. Proceeding with local facts.`);
  }

  // Build Inverted Keyword Index for 10x-50x fast duplicate checks
  const keywordIndex = buildKeywordIndex(existingFacts);
  console.log(`⚡ Inverted keyword index ready with ${keywordIndex.size} indexed terms.`);

  // Step 2: Determine API Key
  let apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is missing. Please add your GEMINI_API_KEY to GitHub Repository Secrets.");
  }

  // Pass full existing facts list so Gemini avoids all previously recorded subjects
  const recentFactsSample = existingFacts.length > 0
    ? existingFacts.map(f => `- ${f.factText}`).join("\n")
    : "";

  let uniqueFact = null;
  let lastErrorDetail = "";
  const attemptErrors = [];

  for (const modelName of MODELS_TO_TRY) {
    console.log(`🤖 Attempting generation with model: ${modelName}...`);
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;

    for (let retry = 1; retry <= 8; retry++) {
      const randomTopic = TOPIC_AREAS[Math.floor(Math.random() * TOPIC_AREAS.length)];
      console.log(`  🎯 Retry ${retry}/8 — Selected topic: "${randomTopic}"`);

      const systemPrompt = `You are a world-class fun fact and trivia curator.
Your task is to generate 1 daily fun fact formatted for social media and Google Tasks.

CRITICAL CONSTRAINTS:
1. LENGTH: Must be strictly UNDER 180 CHARACTERS total.
2. TONE & STYLE: Simple, easy, fun, engaging, and uses 1-2 vibrant emojis.
3. HASHTAG: Must end with #funfact
4. TOPIC DIRECTION: Focus specifically on an obscure, lesser-known fact in: ${randomTopic}
5. AVOID CLICHES: Avoid famous trivia clichés (spiral staircases, murder holes, Roman silk, zero Roman numeral, octopuses, honey, bananas). Pick a genuinely obscure, verifiable fact.
6. DUPLICATE PREVENTION: Do NOT repeat ANY subject, animal, civilization, or fact from this existing list:
${recentFactsSample || "(No previous facts recorded)"}

Provide your response in raw JSON format (no markdown codeblock wrapper) matching this schema:
{
  "factText": "🦒 Giraffes only need 5 to 30 minutes of sleep per day! 😴 #funfact",
  "category": "${randomTopic.split(' ')[0]}",
  "keywords": ["key1", "key2", "key3"],
  "explanation": "Brief context"
}`;

      const payload = {
        contents: [{ parts: [{ text: systemPrompt }] }],
        generationConfig: {
          temperature: 0.95,
          topP: 0.99,
          maxOutputTokens: 2048,
          responseMimeType: "application/json"
        }
      };

      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 30000); // 30-second timeout per call

        const response = await fetch(apiUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
          signal: controller.signal
        });
        clearTimeout(timeoutId);

        const status = response.status;
        const resText = await response.text();

        if (status === 200) {
          reportGeminiProjectUsage(modelName, 200, false);
          let resData;
          try {
            resData = JSON.parse(resText);
          } catch (e) {
            console.log(`  ⚠️ Failed to parse top-level response JSON: ${e.message}`);
            continue;
          }

          const candidateParts = resData && resData.candidates && resData.candidates[0] && resData.candidates[0].content && resData.candidates[0].content.parts;
          if (!candidateParts || !candidateParts.length) {
            const finishReason = (resData && resData.candidates && resData.candidates[0] && resData.candidates[0].finishReason) || "unknown";
            console.log(`  ⚠️ Gemini returned no candidate parts (finishReason: ${finishReason}).`);
            continue;
          }

          const textPart = candidateParts.find(p => p && typeof p.text === "string" && !p.thought) || candidateParts[candidateParts.length - 1];
          const rawText = (textPart && textPart.text) ? textPart.text : "";
          const cleanJsonText = rawText.replace(/```json/gi, "").replace(/```/g, "").trim();

          let parsed = null;
          try {
            parsed = JSON.parse(cleanJsonText);
          } catch (e) {
            const match = rawText.match(/"factText"\s*:\s*"([^"]+)"/);
            if (match && match[1]) {
              parsed = {
                factText: match[1],
                category: randomTopic.split(' ')[0],
                keywords: extractKeywords(match[1])
              };
            } else {
              console.log(`  ⚠️ Could not parse JSON from ${modelName}: ${rawText.substring(0, 120)}`);
            }
          }

          if (parsed && parsed.factText) {
            const dupCheck = checkDuplicate(parsed.factText, existingFacts, keywordIndex);
            console.log(`  📊 Duplicate score: ${dupCheck.similarityScore} (isDuplicate: ${dupCheck.isDuplicate})`);

            if (!dupCheck.isDuplicate) {
              uniqueFact = {
                factText: parsed.factText,
                category: parsed.category || randomTopic.split(' ')[0],
                keywords: parsed.keywords || extractKeywords(parsed.factText),
                similarityScore: dupCheck.similarityScore
              };
              console.log(`  ✨ UNIQUE FACT GENERATED: "${uniqueFact.factText}"`);
              break;
            } else {
              const matchedText = dupCheck.highestMatch ? dupCheck.highestMatch.factText : "";
              console.log(`  ⚠️ Duplicate detected (score ${dupCheck.similarityScore}) | Generated: "${parsed.factText}" | Matched: "${matchedText}"`);
            }
          }
        } else {
          reportGeminiProjectUsage(modelName, status, status === 429);
          let errMsg = resText.substring(0, 200);
          try {
            const errJson = JSON.parse(resText);
            if (errJson && errJson.error && errJson.error.message) {
              errMsg = errJson.error.message;
            }
          } catch (_) {}

          const detail = `[${modelName} retry ${retry}/8] HTTP ${status}: ${errMsg}`;
          lastErrorDetail = detail;
          attemptErrors.push(detail);

          if (status === 503) {
            console.log(`  ❌ ${detail} (high demand). Advancing immediately to next fallback model...`);
            break;
          } else if (status === 429) {
            const retryAfterSec = parseInt(response.headers.get("retry-after") || "0", 10);
            const backoffMs = retryAfterSec > 0
              ? Math.min(retryAfterSec * 1000, 15000)
              : Math.min(3000 * Math.pow(2, retry - 1), 15000);
            console.log(`  ⏳ ${detail} (rate limited). Backing off ${(backoffMs / 1000).toFixed(1)}s before retry...`);
            await new Promise(res => setTimeout(res, backoffMs));
          } else {
            console.log(`  ❌ ${detail}`);
            break; // Move to next model for hard errors (400/401/403/404)
          }
        }
      } catch (err) {
        reportGeminiProjectUsage(modelName, 0, false);
        const errMsg = err.name === 'AbortError' ? 'Request timed out after 30s' : err.message;
        const detail = `[${modelName} retry ${retry}/8] Fetch error: ${errMsg}`;
        lastErrorDetail = detail;
        attemptErrors.push(detail);
        console.log(`  ❌ ${detail}`);
        if (err.name === 'AbortError') {
          break; // Advance to next model on timeout
        }
      }
    }

    if (uniqueFact) break;
  }

  if (!uniqueFact) {
    throw new Error(`Failed to generate non-duplicate fact. Last detail: ${lastErrorDetail} | All errors: ${attemptErrors.join(" | ")}`);
  }

  // Step 3: Save to Web App (Appends to Google Sheet & syncs Google Tasks)
  console.log("💾 Saving unique fact to Google Sheet & Google Tasks via Web App REST POST...");
  const adminApiSecret = (process.env.ADMIN_API_SECRET || "").trim();
  let savedFactRecord = {
    id: "FACT-" + Date.now(),
    date: new Date().toISOString(),
    factText: uniqueFact.factText,
    category: uniqueFact.category,
    keywords: uniqueFact.keywords,
    similarityScore: uniqueFact.similarityScore,
    status: "Posted",
    source: "GitHub Actions Midnight Automation"
  };

  const savePayload = {
    action: "addFact",
    factText: uniqueFact.factText,
    category: uniqueFact.category,
    keywords: uniqueFact.keywords,
    status: "Posted",
    source: "GitHub Actions Midnight Automation"
  };
  if (adminApiSecret) {
    savePayload.adminSecret = adminApiSecret;
  }

  const saveRes = await fetch(webAppUrl, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(savePayload)
  });

  const saveText = await saveRes.text();
  if (!saveText.trim().startsWith("{")) {
    throw new Error(`Web App POST returned HTTP ${saveRes.status} (non-JSON response). Verify Web App deployment access is ANYONE_ANONYMOUS.`);
  }

  const saveJson = JSON.parse(saveText);
  if (!saveJson.success) {
    throw new Error(`Web App POST failed: ${saveJson.error || saveText}`);
  }

  if (saveJson.fact) {
    savedFactRecord = {
      ...savedFactRecord,
      ...saveJson.fact,
      source: "GitHub Actions Midnight Automation"
    };
  }
  console.log(`🎉 SUCCESS! Fact #${savedFactRecord.id} saved to Google Sheet & pushed to Google Tasks (${savedFactRecord.keepNoteId || 'synced'})!`);
  console.log(`Fact: "${uniqueFact.factText}"`);

  // Step 4: Persist full synced dataset + new fact to local data/facts.json
  try {
    const knownIds = new Set(existingFacts.map(f => f.id));
    if (!knownIds.has(savedFactRecord.id)) {
      existingFacts.push(savedFactRecord);
    }
    fs.writeFileSync(localFactsPath, JSON.stringify(existingFacts, null, 2));
    console.log(`📁 Saved updated fact database to local data/facts.json (Total: ${existingFacts.length}).`);
  } catch (err) {
    console.log(`Notice saving local facts.json: ${err.message}`);
  }
  return savedFactRecord;
}

module.exports = {
  runAutomation,
  normalizeText,
  stemWord,
  extractKeywords,
  buildKeywordIndex,
  calculateLevenshteinSimilarity,
  calculateJaccardOverlap,
  checkDuplicate,
  TOPIC_AREAS,
  MODELS_TO_TRY
};

if (require.main === module) {
  runAutomation().catch(err => {
    console.error(`💥 Automation failed: ${err.message}`);
    process.exit(1);
  });
}
