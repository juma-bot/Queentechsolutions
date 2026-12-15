// ==========================================
//QUEEN TECH SULITIONS LIMITED - MAIN JAVASCRIPT
// ==========================================

// Your Business Contact Details (Change as needed)
const BUSINESS_WHATSAPP = '254790033113'; // Format without the '+' sign for wa.me links

// 1. Toggle Live Chat Window Visibility
function toggleChat() {
  const chatWindow = document.getElementById('chat-window');
  const badge = document.querySelector('#chat-toggle span');

  chatWindow.classList.toggle('hidden');

  // Hide notification badge once opened
  if (!chatWindow.classList.contains('hidden') && badge) {
    badge.style.display = 'none';
  }
}

// 2. Append Chat Messages to UI History
function appendMessage(sender, text, showWhatsAppButton = false) {
  const messagesContainer = document.getElementById('chat-messages');
  const messageDiv = document.createElement('div');

  if (sender === 'user') {
    messageDiv.className = 'flex justify-end';
    messageDiv.innerHTML = `<div class="bg-blue-600 text-white p-3 rounded-2xl max-w-[85%] shadow-sm text-sm">${escapeHTML(text)}</div>`;
  } else {
    let extraButtonHTML = '';
    if (showWhatsAppButton) {
      extraButtonHTML = `
                    <div class="mt-3">
                        <a href="https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent('Hello Queen Tech Solutions, I would like to proceed with: ' + text)}" 
                           target="_blank" 
                           class="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-xs font-bold px-3 py-2 rounded-lg transition shadow">
                            <i class="fa-brands fa-whatsapp text-sm"></i> Continue on WhatsApp
                        </a>
                    </div>
                `;
    }

    messageDiv.className = 'flex items-start gap-2';
    messageDiv.innerHTML = `
                <div class="bg-blue-900 text-white p-2 rounded-full text-xs flex-shrink-0"><i class="fa-solid fa-robot"></i></div>
                <div class="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 max-w-[85%] text-gray-700 text-sm">
                    ${text}
                    ${extraButtonHTML}
                </div>
            `;
  }

  messagesContainer.appendChild(messageDiv);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// 3. Automated Intelligent Bot Response Logic
function automatedBotResponse(userMsg) {
  const msgLower = userMsg.toLowerCase();

  // Simulate a natural typing/thinking delay
  setTimeout(() => {
    let reply =
      'Thanks for reaching out! For instant processing, you can talk to our support desk directly on WhatsApp or call us at +254 790 033 113.';
    let includeWhatsAppButton = true;

    if (
      msgLower.includes('company') ||
      msgLower.includes('register') ||
      msgLower.includes('business name')
    ) {
      reply =
        'Private Limited Company registration is *KES 12,650* total (KES 10,650 official BRS fee + KES 2,000 service fee). Business Names cost *KES 1,500* total. Click below to complete your registration on WhatsApp!';
    } else if (
      msgLower.includes('web') ||
      msgLower.includes('website') ||
      msgLower.includes('development')
    ) {
      reply =
        'We build professional business websites starting from *KES 15,000* for landing pages and *KES 35,000* for corporate multi-page websites. Would you like a custom quote?';
    } else if (
      msgLower.includes('kra') ||
      msgLower.includes('ecitizen') ||
      msgLower.includes('search') ||
      msgLower.includes('cr12')
    ) {
      reply =
        'We process official CR12 searches (KES 1,000), Tax Compliance Certificates (KES 400), and KRA Nil Returns (KES 150) instantly. Send your details via WhatsApp to get started!';
    } else if (msgLower.includes('passport') || msgLower.includes('visa')) {
      reply =
        'We handle passport applications (Series A is KES 8,050 total) and foreign visitor visa/visitor pass extensions via eCitizen. Click below to chat with an agent.';
    }

    appendMessage('bot', reply, includeWhatsAppButton);
  }, 800);
}

// 4. Handle Quick Reply Chip Clicks
function sendUserChoice(choiceText) {
  appendMessage('user', choiceText);
  automatedBotResponse(choiceText);
}

// 5. Handle Text Input Submission in Chat
function sendTextMessage() {
  const inputField = document.getElementById('chat-input');
  const text = inputField.value.trim();
  if (text === '') return;

  appendMessage('user', text);
  inputField.value = '';
  automatedBotResponse(text);
}

// 6. Bind Enter Key to Input Field
function handleKeyPress(e) {
  if (e.key === 'Enter') {
    sendTextMessage();
  }
}

// 7. Security Helper to Prevent HTML Injection in Chat
function escapeHTML(str) {
  if (!str) return '';
  var map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;',
  };
  return str.replace(/[&<>'"]/g, function (tag) {
    return map[tag] || tag;
  });
}

// 8. On Window Load: Optional trigger to pop open chat after a few seconds
window.addEventListener('DOMContentLoaded', () => {
  // Automatically prompt chat bubble after 6 seconds to capture user attention
  setTimeout(() => {
    const chatWindow = document.getElementById('chat-window');
    if (chatWindow && chatWindow.classList.contains('hidden')) {
      // You can uncomment the line below if you want the chat to open automatically
      // toggleChat();
    }
  }, 6000);
});


// ==========================================
// WEBSITE QUOTATION ESTIMATOR
// All prices are in KES. Edit the numbers below to change quotes.
// ==========================================
const SITE_TYPES = {
  healthcare:  { label: 'Healthcare Website (clinic / hospital / pharmacy)', min: 60000,  max: 180000, weeks: '3 – 8 weeks' },
  business:    { label: 'Business Website',                                  min: 25000,  max: 65000,  weeks: '1 – 3 weeks' },
  fintech:     { label: 'Fintech Website & Application',                     min: 250000, max: 900000, weeks: '3 – 6 months' },
  ecommerce:   { label: 'E-Commerce Store',                                  min: 65000,  max: 200000, weeks: '3 – 6 weeks' },
  education:   { label: 'School / Education Website',                        min: 45000,  max: 150000, weeks: '3 – 6 weeks' },
  realestate:  { label: 'Real Estate Website',                               min: 50000,  max: 150000, weeks: '3 – 6 weeks' },
  hospitality: { label: 'Hotel / Restaurant Website',                        min: 45000,  max: 120000, weeks: '2 – 5 weeks' },
  ngo:         { label: 'NGO / Church / CBO Website',                        min: 25000,  max: 70000,  weeks: '2 – 4 weeks' },
  portfolio:   { label: 'Portfolio / Personal Website',                      min: 12000,  max: 30000,  weeks: '1 – 2 weeks' },
  custom:      { label: 'Custom Web / Mobile App',                           min: 120000, max: 600000, weeks: '2 – 6 months' },
};

const ADDONS = [
  { id: 'booking',   label: 'Online booking / appointments',     price: 15000 },
  { id: 'mpesa',     label: 'M-Pesa (Daraja) payments',          price: 20000 },
  { id: 'cardpay',   label: 'Card payment gateway',              price: 15000 },
  { id: 'cms',       label: 'Admin dashboard / CMS',             price: 25000 },
  { id: 'portal',    label: 'User login / customer portal',      price: 30000 },
  { id: 'multilang', label: 'Multi-language (English / Kiswahili)', price: 10000 },
  { id: 'seo',       label: 'Advanced SEO & analytics',          price: 8000 },
  { id: 'logo',      label: 'Logo & brand identity',             price: 7000 },
  { id: 'content',   label: 'Content writing & photography',     price: 12000 },
  { id: 'mobile',    label: 'Android / iOS mobile app',          price: 150000 },
];

const MAINTENANCE_PLANS = {
  none:     { label: 'No maintenance plan',              monthly: 0 },
  basic:    { label: 'Basic Care – KES 3,500 / month',   monthly: 3500 },
  business: { label: 'Business Care – KES 7,500 / month', monthly: 7500 },
  premium:  { label: 'Premium / Fintech Care – from KES 18,000 / month', monthly: 18000 },
};

function formatKES(n) {
  return 'KES ' + Math.round(n).toLocaleString('en-KE');
}

function initQuoteEstimator() {
  const typeSel = document.getElementById('q-type');
  if (!typeSel) return;

  typeSel.innerHTML = Object.entries(SITE_TYPES)
    .map(([key, t]) => `<option value="${key}">${t.label}</option>`)
    .join('');

  document.getElementById('q-addons').innerHTML = ADDONS.map(
    (a) => `
      <label class="flex items-center justify-between gap-2 border rounded-lg p-2.5 cursor-pointer hover:bg-blue-50">
        <span class="flex items-center gap-2">
          <input type="checkbox" value="${a.id}" class="q-addon h-4 w-4" onchange="updateQuote()">
          <span>${a.label}</span>
        </span>
        <span class="text-xs font-semibold text-gray-500 whitespace-nowrap">+ ${formatKES(a.price)}</span>
      </label>`
  ).join('');

  document.getElementById('q-maint').innerHTML = Object.entries(MAINTENANCE_PLANS)
    .map(([key, m]) => `<option value="${key}">${m.label}</option>`)
    .join('');
  document.getElementById('q-maint').value = 'basic';

  updateQuote();
}

function getQuoteState() {
  const type = SITE_TYPES[document.getElementById('q-type').value];
  const addons = Array.from(document.querySelectorAll('.q-addon:checked')).map((cb) =>
    ADDONS.find((a) => a.id === cb.value)
  );
  const addonTotal = addons.reduce((sum, a) => sum + a.price, 0);
  const plan = MAINTENANCE_PLANS[document.getElementById('q-maint').value];
  return { type, addons, addonTotal, plan };
}

function updateQuote() {
  const { type, addonTotal, plan } = getQuoteState();
  const devMin = type.min + addonTotal;
  const devMax = type.max + addonTotal;
  const maintYear = plan.monthly * 12;

  document.getElementById('q-dev-range').textContent = formatKES(devMin) + ' – ' + formatKES(devMax);
  document.getElementById('q-maint-cost').textContent =
    plan.monthly ? formatKES(plan.monthly) + ' / month' : 'Not selected';
  document.getElementById('q-total-range').textContent =
    formatKES(devMin + maintYear) + ' – ' + formatKES(devMax + maintYear);
  document.getElementById('q-timeline').innerHTML =
    '<i class="fa-regular fa-clock mr-1"></i> Typical delivery: <strong>' + type.weeks + '</strong>';
}

// Called by the "Get a Quote" buttons on each website-type card
function selectSiteType(key) {
  const typeSel = document.getElementById('q-type');
  if (!typeSel) return;
  typeSel.value = key;
  updateQuote();
  document.getElementById('quote-estimator').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function sendQuoteToWhatsApp() {
  const { type, addons, addonTotal, plan } = getQuoteState();
  const name = document.getElementById('q-name').value.trim();
  const phone = document.getElementById('q-phone').value.trim();
  const devMin = type.min + addonTotal;
  const devMax = type.max + addonTotal;

  const lines = [
    'Hello Queen Tech Solutions, I would like a website quotation.',
    '',
    'Website type: ' + type.label,
    'Extra features: ' + (addons.length ? addons.map((a) => a.label).join(', ') : 'None'),
    'Maintenance: ' + (plan.monthly ? plan.label : 'None'),
    'Estimated development: ' + formatKES(devMin) + ' - ' + formatKES(devMax),
  ];
  if (name) lines.push('Name: ' + name);
  if (phone) lines.push('Phone: ' + phone);

  window.open(
    'https://wa.me/' + BUSINESS_WHATSAPP + '?text=' + encodeURIComponent(lines.join('\n')),
    '_blank'
  );
}

window.addEventListener('DOMContentLoaded', initQuoteEstimator);
