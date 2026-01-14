const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const fixtureDir = path.join(__dirname, 'fixtures');
const samplePath = path.join(fixtureDir, 'sample.png');
const sampleBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGNgYAAAAAMAASsJTYQAAAAASUVORK5CYII=';

// Ensure fixture exists
test.beforeAll(async () => {
  if (!fs.existsSync(fixtureDir)) fs.mkdirSync(fixtureDir, { recursive: true });
  if (!fs.existsSync(samplePath)) fs.writeFileSync(samplePath, Buffer.from(sampleBase64, 'base64'));
});

test.beforeEach(async ({ page }) => {
  page.on('pageerror', (e) => console.log('PAGE ERROR:', e.message));
  page.on('console', (msg) => console.log('PAGE LOG:', msg.text()));
  await page.goto('http://localhost:8000');
  // Ensure any DOMContentLoaded listeners inside inlined scripts are executed
  await page.evaluate(() => { document.dispatchEvent(new Event('DOMContentLoaded')); });
});

test('intent classifier — contact becomes WhatsApp link', async ({ page }) => {
  // Debug: ensure initialization functions exist and check script tag
  const initStatus = await page.evaluate(() => ({ hasInitialize: typeof initializeChat !== 'undefined', hasLoadHistory: typeof loadChatHistory !== 'undefined', chatMessagesSelector: !!document.querySelector('.chat-messages'), mainScript: (() => { const s = document.querySelector('script[src="assets/js/main.js"]'); return s ? { present: true, type: s.type || 'classic' } : { present: false }; })() }));
  console.log('PAGE INIT STATUS', initStatus);

  // Open chat programmatically to avoid flaky toggle timing
  await page.evaluate(() => {
    const chatToggle = document.querySelector('.chat-toggle');
    const chatWindow = document.querySelector('.chat-window');
    if (chatWindow) { chatWindow.classList.add('active'); chatWindow.setAttribute('aria-hidden', 'false'); }
    if (chatToggle) chatToggle.setAttribute('aria-expanded', 'true');
    try { if (window.loadChatHistory) window.loadChatHistory(); } catch (e) {}
  });
  await page.waitForSelector('.chat-input:visible');
  await page.fill('.chat-input', 'میخوام تماس بگیرم با واتساپ');
  await page.press('.chat-input', 'Enter');

  // small pause to allow async UI updates
  await page.waitForTimeout(500);

  // Wait for appearing link
  const link = page.locator('.chat-link');
  await expect(link).toBeVisible();
  const href = await link.getAttribute('href');
  expect(href).toContain('wa.me');
  // ensure updated WhatsApp number is used
  expect(href).toContain('905375568287');
  const encoded = href.split('?text=')[1] || '';
  const decoded = decodeURIComponent(encoded);
  // user message should be present in the prefilled text
  expect(decoded).toContain('میخوام تماس بگیرم با واتساپ');
  // english template prefix should be present for default language
  expect(decoded).toContain("Hello, I'd like to get in touch regarding:");
});

test('contact prefill is localized when language changed', async ({ page }) => {
  // switch to Arabic and send a contact message
  await page.evaluate(()=>switchLanguage('ar'));
  await page.waitForTimeout(100);
  await page.evaluate(() => {
    const chatToggle = document.querySelector('.chat-toggle');
    const chatWindow = document.querySelector('.chat-window');
    if (chatWindow) { chatWindow.classList.add('active'); chatWindow.setAttribute('aria-hidden', 'false'); }
    if (chatToggle) chatToggle.setAttribute('aria-expanded', 'true');
    try { if (window.loadChatHistory) window.loadChatHistory(); } catch (e) {}
  });
  await page.waitForSelector('.chat-input:visible');
  await page.fill('.chat-input', 'تماس واتساپ');
  await page.press('.chat-input', 'Enter');
  await page.waitForTimeout(500);
  const link = page.locator('.chat-link');
  await expect(link).toBeVisible();
  const href = await link.getAttribute('href');
  expect(href).toContain('905375568287');
  const encoded = href.split('?text=')[1] || '';
  const decoded = decodeURIComponent(encoded);
  // Arabic prefix should be used
  expect(decoded.startsWith('مرحبًا')).toBeTruthy();
  // user message should be included (we sent 'تماس واتساپ')
  expect(decoded).toContain('تماس واتساپ');
});

test('designer flow end-to-end with backend mock and file upload', async ({ page }) => { 
  // Intercept the design POST and return a mock reply
  await page.route('**/api/design', async (route) => {
    const req = route.request();
    try {
      const post = JSON.parse(req.postData() || '{}');
      // ensure language was sent and attachments are present
      expect(post.language).toBe('en');
      expect(post.attachments && post.attachments.length > 0).toBeTruthy();
      expect(post.attachments[0].name).toContain('sample.png');
    } catch(e) {
      throw e;
    }
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ reply: 'Mock AI suggestions: Use natural wood and neutral palette.' }) });
  });

  // Ensure backend is enabled so finish() will call submitDesign and we get an AI reply
  await page.evaluate(() => {
    localStorage.setItem('chat_settings', JSON.stringify({ backendEnabled: true, backendUrl: '/api/design' }));
  });

  // Open chat programmatically to avoid flaky toggle timing
  await page.evaluate(() => {
    const chatToggle = document.querySelector('.chat-toggle');
    const chatWindow = document.querySelector('.chat-window');
    if (chatWindow) { chatWindow.classList.add('active'); chatWindow.setAttribute('aria-hidden', 'false'); }
    if (chatToggle) chatToggle.setAttribute('aria-expanded', 'true');
    try { if (window.loadChatHistory) window.loadChatHistory(); } catch (e) {}
  });
  await page.waitForSelector('.chat-input:visible');

  // Trigger designer by a design-related message
  await page.fill('.chat-input', 'میخواهم طراحی داخلی انجام بدم');
  await page.press('.chat-input', 'Enter');

  // First question should show as a chat message (check last admin message)
  await expect(page.locator('.chat-messages .chat-text').last()).toContainText('What type of project');

  // Choose an option (Residential)
  await page.click('.chat-options .option:has-text("Residential")');
  // wait for next question to appear
  await page.waitForSelector('.chat-messages .chat-message.admin .chat-text:has-text("Which room")', { timeout: 5000 });

  // Next, provide text for rooms
  await page.fill('.chat-input', 'kitchen, living room');
  await page.press('.chat-input', 'Enter');
  // wait for area prompt before typing the area to avoid race conditions
  await page.waitForSelector('.chat-messages .chat-message.admin .chat-text:has-text("Approximate area")', { timeout: 5000 });

  // Provide area (approximate)
  await page.fill('.chat-input', '120');
  await page.press('.chat-input', 'Enter');

  // Wait for the style question to appear, then for style options
  await page.waitForSelector('.chat-messages .chat-message.admin .chat-text:has-text("Preferred design style?")', { timeout: 6000 });
  await page.waitForSelector('.chat-options .option:has-text("Modern")', { timeout: 10000 });
  await page.click('.chat-options .option:has-text("Modern")');

  // After style comes budget (options) and timeline (options) before images
  await page.waitForSelector('.chat-options .option:has-text("$5,000 - $20,000")', { timeout: 5000 });
  await page.click('.chat-options .option:has-text("$5,000 - $20,000")');

  await page.waitForSelector('.chat-options .option:has-text("1-3 months")', { timeout: 5000 });
  await page.click('.chat-options .option:has-text("1-3 months")');

  // Wait for file input to appear for images question
  await page.waitForSelector('input[type="file"]', { timeout: 5000 });
  await page.setInputFiles('input[type="file"]', samplePath);

  // Wait for the assistant to ask for contact before typing it (avoid race)
  await page.waitForSelector('.chat-messages .chat-message.admin .chat-text:has-text("What is the best email or phone to reach you")', { timeout: 5000 });

  // Fill contact
  await page.fill('.chat-input', 'test@example.com');
  await page.keyboard.press('Enter');

  // Wait for the AI reply message to appear (match admin message specifically)
  await expect(page.locator('.chat-messages .chat-message.admin .chat-text:has-text("Design AI")')).toBeVisible({ timeout: 5000 });

  // WhatsApp link should be visible after finishing
  await expect(page.locator('.chat-link')).toBeVisible();
  // verify WhatsApp prefill includes attachments and the uploaded file name
  const waLink = page.locator('.chat-link').last();
  await expect(waLink).toBeVisible();
  const waHref = await waLink.getAttribute('href');
  const waEncoded = waHref.split('?text=')[1] || '';
  const waDecoded = decodeURIComponent(waEncoded);
  expect(waDecoded).toContain('Attachments:');
  expect(waDecoded).toContain('sample.png');
});
