/**
 * End-to-End Automated Verification Test Suite — FactVault AI v6.0.0
 * Tests Fail-Closed Admin Auth, XSS Escaping, UI Remodel (2x2 Mobile KPI,
 * Unclipped Nav, Spotlight, Dynamic Category Chips, 24/page Pagination),
 * Responsive Layouts (375/768/1280px), and Console Error Gate.
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('C:/Users/Brian/Documents/antigravity/brian_theater/node_modules/puppeteer-core');

const CHROME_PATH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PORT = 8089;
const ROOT_DIR = path.resolve(__dirname, '..');

function createServer() {
  const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml'
  };

  return http.createServer((req, res) => {
    let cleanUrl = req.url.split('?')[0];
    if (cleanUrl === '/favicon.ico') {
      res.writeHead(204);
      res.end();
      return;
    }
    let filePath = (cleanUrl === '/' || cleanUrl === '')
      ? path.join(ROOT_DIR, 'index.html')
      : path.join(ROOT_DIR, cleanUrl);

    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Not Found');
        return;
      }
      const ext = path.extname(filePath);
      const contentType = mimeTypes[ext] || 'application/octet-stream';
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(data);
    });
  });
}

async function runVerification() {
  console.log('🚀 Starting FactVault AI v6.0.0 E2E Security & UI Remodel Test Suite...');
  const server = createServer();
  await new Promise((resolve) => server.listen(PORT, resolve));
  console.log(`📡 Local test server running on http://127.0.0.1:${PORT}`);

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  const page = await browser.newPage();
  const consoleErrors = [];

  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });

  page.on('pageerror', err => {
    consoleErrors.push(err.toString());
  });

  try {
    // -------------------------------------------------------------
    // TEST 1: Public Default State & Real Analytics / Spotlight
    // -------------------------------------------------------------
    console.log('\n[TEST 1] Verifying Public Default State, Real Analytics & Today\'s Spotlight...');
    await page.setViewport({ width: 1280, height: 900 });
    await page.goto(`http://127.0.0.1:${PORT}/index.html`, { waitUntil: 'domcontentloaded', timeout: 15000 });
    await page.waitForFunction(() => !!window.app && window.app.facts.length > 0);
    await new Promise(r => setTimeout(r, 700)); // allow local/cloud sync

    const publicState = await page.evaluate(() => {
      const settingsTabBtn = document.getElementById('adminSettingsTabBtn');
      const settingsSection = document.getElementById('settings');
      const adminLoginBtn = document.getElementById('adminLoginBtn');
      const adminProfilePill = document.getElementById('adminProfilePill');
      const spotlightText = document.getElementById('spotlightFactText')?.textContent?.trim() || '';
      const totalFacts = parseInt(document.getElementById('statTotalFacts')?.textContent || '0', 10);
      const uniqueness = document.getElementById('statUniquenessRate')?.textContent?.trim() || '';
      const streak = document.getElementById('statStreak')?.textContent?.trim() || '';

      return {
        btnDisplay: window.getComputedStyle(settingsTabBtn).display,
        secDisplay: window.getComputedStyle(settingsSection).display,
        loginDisplay: window.getComputedStyle(adminLoginBtn).display,
        profileDisplay: window.getComputedStyle(adminProfilePill).display,
        isAdmin: window.app.isAdmin,
        spotlightText,
        totalFacts,
        uniqueness,
        streak
      };
    });

    console.log('Public State Check:', publicState);
    if (publicState.btnDisplay !== 'none' || publicState.secDisplay !== 'none' || publicState.isAdmin !== false) {
      throw new Error('FAIL: Admin Settings exposed to public visitor!');
    }
    if (publicState.loginDisplay === 'none' || publicState.profileDisplay !== 'none') {
      throw new Error('FAIL: Header auth controls incorrect for unauthenticated state!');
    }
    if (!publicState.spotlightText || publicState.spotlightText.includes('Loading')) {
      throw new Error('FAIL: Today\'s Fact Spotlight did not render!');
    }
    if (publicState.totalFacts < 64) {
      throw new Error(`FAIL: Expected >= 64 facts, got ${publicState.totalFacts}`);
    }
    if (publicState.streak === `${publicState.totalFacts} Days`) {
      throw new Error(`FAIL: Streak is still hardcoded to totalFacts (${publicState.streak})!`);
    }
    console.log('✅ TEST 1 PASSED: Public dashboard, spotlight, and real analytics verified.');

    // -------------------------------------------------------------
    // TEST 2: Fail-Closed Admin Login (Zero Unconditional Bypass!)
    // -------------------------------------------------------------
    console.log('\n[TEST 2] Verifying Clicking #adminLoginBtn Does NOT Grant Bypass...');
    await page.click('#adminLoginBtn');
    await new Promise(r => setTimeout(r, 200));

    const clickAuthResult = await page.evaluate(() => {
      const modalVisible = !document.getElementById('appModalBackdrop').classList.contains('hidden');
      // Attempt localStorage.factvault_admin_email spoofing
      localStorage.setItem('factvault_admin_email', 'attacker@evil.com');
      const spoofAuthorized = window.app.isAuthorizedAdminEmail('attacker@evil.com');
      localStorage.removeItem('factvault_admin_email');
      return {
        isAdmin: window.app.isAdmin,
        modalVisible,
        spoofAuthorized
      };
    });

    console.log('Fail-Closed Auth Check:', clickAuthResult);
    if (clickAuthResult.isAdmin !== false) {
      throw new Error('FAIL: Clicking #adminLoginBtn bypassed authentication and granted admin!');
    }
    if (!clickAuthResult.modalVisible) {
      throw new Error('FAIL: Clicking #adminLoginBtn did not open the Verified Admin Sign-In modal!');
    }
    if (clickAuthResult.spoofAuthorized !== false) {
      throw new Error('FAIL: localStorage.factvault_admin_email spoofing was trusted!');
    }
    await page.click('#appModalCloseBtn');
    console.log('✅ TEST 2 PASSED: Zero login bypass and localStorage spoofing rejected.');

    // -------------------------------------------------------------
    // TEST 3: Reject Forged / Unverified JWT & Unauthorized Tab Switch
    // -------------------------------------------------------------
    console.log('\n[TEST 3] Verifying Rejection of Forged JWT & Unauthorized Settings Tab Switch...');
    const forgedToken = 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.' +
      Buffer.from(JSON.stringify({
        email: 'briandivacox@gmail.com',
        email_verified: false,
        iss: 'https://accounts.google.com',
        exp: Math.floor(Date.now() / 1000) + 3600
      })).toString('base64') + '.forgedsig';

    const rejectionResult = await page.evaluate(async (token) => {
      await window.app.handleGoogleCredentialResponse({ credential: token });
      window.app.switchTab('settings');
      return {
        isAdmin: window.app.isAdmin,
        activeTab: document.querySelector('.tab-btn.active')?.dataset?.tab
      };
    }, forgedToken);

    if (rejectionResult.isAdmin !== false || rejectionResult.activeTab === 'settings') {
      throw new Error('FAIL: Unverified/forged JWT or route switch bypassed admin gate!');
    }
    console.log('✅ TEST 3 PASSED: Forged/unverified JWT and unauthorized settings switch rejected.');

    // -------------------------------------------------------------
    // TEST 4: Fact Log Pagination (24/page) & Dynamic Category Chips
    // -------------------------------------------------------------
    console.log('\n[TEST 4] Verifying 24/page Pagination & Dynamic Category Filter Chips...');
    await page.click('.tab-btn[data-tab="factLog"]');
    await new Promise(r => setTimeout(r, 200));

    const factLogState = await page.evaluate(() => {
      const cardsOnPage1 = document.querySelectorAll('#fullFactGrid .fact-card').length;
      const chipCount = document.querySelectorAll('#categoryChipsBar .category-chip').length;
      const optionCount = document.querySelectorAll('#categoryFilter option').length;
      const paginationText = document.querySelector('#factLogPagination .pagination-summary')?.textContent || '';
      return { cardsOnPage1, chipCount, optionCount, paginationText };
    });

    console.log('Fact Log State:', factLogState);
    if (factLogState.cardsOnPage1 !== 24) {
      throw new Error(`FAIL: Expected 24 paginated cards on page 1, got ${factLogState.cardsOnPage1}`);
    }
    if (factLogState.optionCount <= 9) {
      throw new Error(`FAIL: Category filter is still static (${factLogState.optionCount} options)!`);
    }
    if (factLogState.chipCount < 5) {
      throw new Error(`FAIL: Dynamic category chips did not render (${factLogState.chipCount})!`);
    }

    // Click page 2 and assert pagination advances
    await page.evaluate(() => {
      const p2 = Array.from(document.querySelectorAll('#factLogPagination .page-btn')).find(b => b.textContent.trim() === '2');
      if (p2) p2.click();
    });
    const page2Summary = await page.evaluate(() => document.querySelector('#factLogPagination .pagination-summary')?.textContent || '');
    if (!page2Summary.includes('Page 2')) {
      throw new Error(`FAIL: Pagination did not advance to Page 2 (${page2Summary})`);
    }
    console.log('✅ TEST 4 PASSED: 24/page pagination & dynamic category chips verified.');

    // -------------------------------------------------------------
    // TEST 5: DOM XSS Protection (Fact Cards & Toasts)
    // -------------------------------------------------------------
    console.log('\n[TEST 5] Verifying Strict DOM XSS Escaping in Cards & Toasts...');
    const xssResult = await page.evaluate(() => {
      window.__xssTriggered = false;
      const maliciousFact = {
        id: 'FACT-XSS-<img src=x onerror="window.__xssTriggered=true">',
        date: new Date().toISOString(),
        factText: `<img src=x onerror="window.__xssTriggered=true"> 'quotes' & "double"`,
        category: `<script>window.__xssTriggered=true</script>`,
        keywords: [`<svg onload="window.__xssTriggered=true">`],
        status: 'Posted',
        source: `<img src=x onerror="window.__xssTriggered=true">`
      };
      const cardEl = window.app.createFactCardElement(maliciousFact);
      document.getElementById('fullFactGrid').prepend(cardEl);
      window.app.showToast(`<img src=x onerror="window.__xssTriggered=true">`, 'info');
      const hasInjectedImg = cardEl.querySelectorAll('img, script, svg').length > 0;
      const toastHasImg = document.querySelectorAll('#toastContainer img, #toastContainer script').length > 0;
      return {
        xssTriggered: window.__xssTriggered,
        hasInjectedImg,
        toastHasImg
      };
    });

    if (xssResult.xssTriggered || xssResult.hasInjectedImg || xssResult.toastHasImg) {
      throw new Error(`FAIL: XSS payload executed or rendered raw HTML! ${JSON.stringify(xssResult)}`);
    }
    console.log('✅ TEST 5 PASSED: Zero XSS execution or raw HTML injection in cards & toasts.');

    // -------------------------------------------------------------
    // TEST 6: Mobile 375px Layout (2x2 KPI, Unclipped Nav, 0 Overflow)
    // -------------------------------------------------------------
    console.log('\n[TEST 6] Verifying Mobile 375px 2x2 KPI Grid, Unclipped Nav Tabs & Multi-Viewport Zero Overflow...');
    await page.click('.tab-btn[data-tab="dashboard"]');
    const viewports = [
      { width: 375, height: 812, name: 'Mobile (375px)' },
      { width: 768, height: 1024, name: 'Tablet (768px)' },
      { width: 1280, height: 900, name: 'Desktop (1280px)' }
    ];

    for (const vp of viewports) {
      await page.setViewport({ width: vp.width, height: vp.height });
      await new Promise(r => setTimeout(r, 200));

      const layout = await page.evaluate(() => {
        const docWidth = document.documentElement.scrollWidth;
        const winWidth = window.innerWidth;
        const nav = document.querySelector('.nav-tabs');
        const navOverflow = nav ? (nav.scrollWidth > nav.clientWidth + 1) : false;
        const kpiCards = Array.from(document.querySelectorAll('.stats-grid .stat-card')).map(el => el.getBoundingClientRect());
        const kpiCols = kpiCards.length >= 2 && Math.abs(kpiCards[0].top - kpiCards[1].top) < 5 ? 2 : 1;
        const spotlightTop = document.getElementById('todayFactSpotlight')?.getBoundingClientRect()?.top || 9999;
        return {
          docWidth,
          winWidth,
          hasOverflow: docWidth > winWidth,
          navOverflow,
          kpiCols,
          spotlightTop: Math.round(spotlightTop)
        };
      });

      console.log(`Viewport ${vp.name}:`, layout);
      if (layout.hasOverflow) {
        throw new Error(`FAIL: Horizontal overflow on ${vp.name}! scrollWidth=${layout.docWidth} > innerWidth=${layout.winWidth}`);
      }
      if (layout.navOverflow) {
        throw new Error(`FAIL: Nav tabs clipped horizontally on ${vp.name}!`);
      }
      if (vp.width === 375) {
        if (layout.kpiCols < 2) {
          throw new Error('FAIL: Mobile KPI grid is not 2x2!');
        }
        if (layout.spotlightTop >= 700) {
          throw new Error(`FAIL: Today's Fact Spotlight pushed too far below mobile fold (top=${layout.spotlightTop}px)!`);
        }
      }
    }
    console.log('✅ TEST 6 PASSED: 2x2 mobile KPI grid, unclipped wrapped nav tabs, spotlight above fold, 0 overflow.');

    // -------------------------------------------------------------
    // TEST 7: Console Error Gate
    // -------------------------------------------------------------
    console.log('\n[TEST 7] Checking Console Errors...');
    const realErrors = consoleErrors.filter(err => !err.includes('accounts.google.com') && !err.includes('oauth2.googleapis.com'));
    if (realErrors.length > 0) {
      console.error('Console errors logged:', realErrors);
      throw new Error(`FAIL: Detected ${realErrors.length} fatal console error(s)!`);
    }
    console.log('✅ TEST 7 PASSED: 0 fatal console errors detected.');

    console.log('\n🎉 ALL 7 v6.0.0 E2E VERIFICATION SUITE ASSERTIONS PASSED WITH 100% SUCCESS!\n');

  } finally {
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
    console.log('🛑 Server closed and browser terminated cleanly.');
  }
}

runVerification().catch(err => {
  console.error('\n❌ E2E TEST FAILED:', err);
  process.exit(1);
});
