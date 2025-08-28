console.log("Email Writer Assistant loaded");

const API_URL = "http://localhost:8080/api/email/generate";
const SELECTORS = {
  toolbar: ['.btC', '.gU.Up', '.Am.Al.editable', '[role="dialog"] .btC', '.aDj', '.btc'],
  content: ['[role="textbox"][contenteditable="true"]', '.editable[contenteditable="true"]', '[contenteditable="true"]'],
  name: ['.gb_d', '.gb_Db .gb_d', '[data-hovercard-id*="@"] .gb_d', '[aria-label*="Account"] .gb_d']
};

const find = (selectors) => selectors.find(s => document.querySelector(s)) && document.querySelector(selectors.find(s => document.querySelector(s)));
const getContent = () => (find(SELECTORS.content)?.innerText || '').trim();
const getName = () => {
  const el = find(SELECTORS.name);
  if (!el) return '';
  const name = el.textContent.trim().replace(/\s*\([^)]*\)/g, '').split(' ')[0];
  return name?.length > 1 && !name.toLowerCase().includes('noreply') ? name : '';
};

const cleanResponse = (text) => {
  return text
    .replace(/^(Okay,?\s*here'?s?\s*(a\s*)?(professional\s*and\s*)?friendly\s*email\s*reply.*?:|Here'?s?\s*(a\s*)?(professional\s*and\s*)?friendly\s*email\s*reply.*?:|\*\*Email\s*Body:\*\*|\*\*Email\s*Response:\*\*|\*\*Reply:\*\*|Subject:.*?\n|Email\s*Body:|Response:|Reply:)/i, '')
    .replace(/\*\*(.*?)\*\*/g, '$1').replace(/\*(.*?)\*/g, '$1').replace(/^#+\s*/gm, '')
    .replace(/\n*(Best regards?,?\s*)?(Noreply|No-reply|noreply)\s*$/i, '').trim();
};

const formatEmail = (content, name) => {
  const clean = cleanResponse(content);
  const formatted = clean.includes('\n') ? clean : clean.replace(/\.\s+/g, '.\n\n');
  const hasGreeting = /^(Hi|Hello|Dear|Hey)/i.test(formatted);
  const email = hasGreeting ? formatted : `Hi,\n\n${formatted}`;
  return `${email}\n\nBest regards${name ? `,\n${name}` : ''}`;
};

const insertContent = (content) => {
  const area = find(SELECTORS.content);
  if (!area) return false;
  const formatted = formatEmail(content, getName());
  if (area.contentEditable === 'true') area.innerHTML = formatted.replace(/\n/g, '<br>');
  else area.value = formatted;
  area.dispatchEvent(new Event('input', { bubbles: true }));
  return true;
};

const generateEmail = async (content, tone) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ emailContent: content, tone })
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const text = await response.text();
  try { return JSON.parse(text); } catch { return { generatedContent: text.trim() }; }
};

const createPopup = () => {
  document.querySelector('.ai-tone-popup')?.remove();
  const popup = document.createElement('div');
  popup.className = 'ai-tone-popup';
  popup.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:white;border:1px solid #dadce0;border-radius:8px;box-shadow:0 4px 16px rgba(0,0,0,0.2);padding:20px;z-index:999999;min-width:320px;font-family:Roboto,sans-serif';
  
  const tones = [
    { value: 'friendly', emoji: '😊', desc: 'Friendly - Warm and approachable' },
    { value: 'formal', emoji: '🎩', desc: 'Formal - Professional and polite' },
    { value: 'casual', emoji: '😎', desc: 'Casual - Relaxed and informal' }
  ];
  
  popup.innerHTML = `
    <h3 style="margin:0 0 16px 0;color:#202124;font-size:16px">AI Email Assistant</h3>
    <p style="margin:0 0 16px 0;color:#5f6368;font-size:14px">Select tone:</p>
    <div class="tones" style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px">
      ${tones.map((t, i) => `
        <label style="display:flex;align-items:center;cursor:pointer;padding:8px;border-radius:4px" data-tone="${t.value}">
          <input type="radio" name="tone" value="${t.value}" ${i === 0 ? 'checked' : ''} style="margin-right:8px">
          <span style="font-size:14px;color:#202124">${t.emoji} ${t.desc}</span>
        </label>
      `).join('')}
    </div>
    <div style="display:flex;gap:8px;justify-content:flex-end">
      <button class="cancel" style="background:#f8f9fa;color:#5f6368;border:1px solid #dadce0;border-radius:4px;padding:8px 16px;cursor:pointer;font-size:14px">Cancel</button>
      <button class="generate" style="background:#4285f4;color:white;border:none;border-radius:4px;padding:8px 16px;cursor:pointer;font-size:14px">Generate</button>
    </div>
  `;
  
  document.body.appendChild(popup);
  
  // Events
  popup.querySelectorAll('label').forEach(label => {
    label.onmouseenter = () => label.style.backgroundColor = '#f8f9fa';
    label.onmouseleave = () => label.style.backgroundColor = 'transparent';
    label.onclick = () => label.querySelector('input').checked = true;
  });
  
  popup.querySelector('.cancel').onclick = () => popup.remove();
  popup.onclick = (e) => e.target === popup && popup.remove();
  
  popup.querySelector('.generate').onclick = async () => {
    const tone = popup.querySelector('input:checked')?.value || 'friendly';
    const content = getContent();
    if (!content) return alert('Please write some content first.');
    
    const btn = popup.querySelector('.generate');
    btn.textContent = 'Generating...';
    btn.disabled = true;
    
    try {
      const result = await generateEmail(content, tone);
      if (result?.generatedContent) {
        insertContent(result.generatedContent);
        popup.remove();
      } else alert('Failed to generate content.');
    } catch (error) {
      console.error('API Error:', error);
      alert(error.message.includes('CORS') ? 'CORS Error: Configure backend for Gmail' : 'Error: Check backend connection');
    } finally {
      btn.textContent = 'Generate';
      btn.disabled = false;
    }
  };
};

const createButton = () => {
  const btn = document.createElement('button');
  btn.className = 'ai-assistant-button';
  btn.textContent = '✨ AI';
  btn.title = 'Generate AI Reply';
  btn.style.cssText = 'background:#4285f4!important;color:white!important;border:none!important;border-radius:4px!important;padding:6px 12px!important;margin:0 4px!important;cursor:pointer!important;font-size:12px!important;font-family:Roboto,sans-serif!important;z-index:1000!important;position:relative!important';
  btn.onclick = (e) => { e.preventDefault(); e.stopPropagation(); createPopup(); };
  btn.onmouseenter = () => btn.style.backgroundColor = '#3367d6!important';
  btn.onmouseleave = () => btn.style.backgroundColor = '#4285f4!important';
  return btn;
};

const injectButton = () => {
  document.querySelectorAll('.ai-assistant-button').forEach(btn => btn.remove());
  const toolbar = find(SELECTORS.toolbar);
  if (toolbar) {
    const btn = createButton();
    toolbar.insertBefore(btn, toolbar.firstChild);
    console.log('Button injected');
  }
};

// Observer
let timeout;
new MutationObserver(() => {
  clearTimeout(timeout);
  timeout = setTimeout(injectButton, 1000);
}).observe(document.body, { childList: true, subtree: true });

setTimeout(injectButton, 2000);