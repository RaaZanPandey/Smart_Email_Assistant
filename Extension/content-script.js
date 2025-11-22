// ---------- Get Email Content ----------
function getEmailContent() {
  const selectors = [
    '.a3s.aiL',        // main message body
    '.gmail_quote',    // quoted content
    '.a3s',            // fallback
    '.h7',             // thread preview
    '[role="presentation"]'
  ];
  for (const selector of selectors) {
    const content = document.querySelector(selector);
    if (content) return content.innerText.trim();
  }
  return '';
}

// ---------- Find Compose Toolbar ----------
function findComposeToolbar() {
  const selectors = ['.btC', '.aDh', '[role="toolbar"]', '.gU.Up'];
  for (const selector of selectors) {
    const toolbar = document.querySelector(selector);
    if (toolbar) return toolbar;
  }
  return null;
}

// ---------- Create Main AI Button ----------
function createAIButton() {
  const button = document.createElement('div');
  button.className = 'T-I J-J5-Ji aoO v7 T-I-atl L3 ai-reply-button';
  button.style.marginRight = '8px';
  button.style.cursor = "pointer";
  button.style.backgroundColor = '#1a73e8'; // blue like Gmail
  button.style.color = '#fff';
  button.style.borderRadius = '4px';
  button.style.padding = '4px 12px';
  button.style.fontSize = '13px';
  button.style.display = 'inline-flex';
  button.style.alignItems = 'center';
  button.style.justifyContent = 'center';
  button.style.minWidth = '80px';
  button.style.height = '32px';
  button.innerText = 'AI Reply ✨';
  button.setAttribute('role', 'button');
  button.onmouseenter = () => button.style.filter = 'brightness(0.9)';
  button.onmouseleave = () => button.style.filter = 'brightness(1)';
  return button;
}

// ---------- Convert Plain Text to HTML ----------
function textToHtml(text) {
  return text
    .split(/\n{2,}/)
    .map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`)
    .join('');
}

// ---------- Handle AI Reply ----------
async function handleAIReply(tone) {
  try {
    const composeBox = document.querySelector('.Am.Al.editable.LW-avf.tS-tW'); 
    if (!composeBox) {
      alert("✉️ Could not find compose box.");
      return;
    }

    const emailContent = getEmailContent();
    if (!emailContent) {
      alert("⚠️ Could not read email content.");
      return;
    }

    // Show generating state
    composeBox.focus();
    composeBox.innerHTML += `<p><em>Generating AI reply...</em></p>`;
    composeBox.dispatchEvent(new InputEvent("input", { bubbles: true }));

    const response = await fetch("http://localhost:8080/api/email/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        emailContent: emailContent,
        tone: tone
      })
    });

    if (!response.ok) throw new Error(`API Request Failed (${response.status})`);
    const generatedReply = await response.text();

    // Insert formatted reply
    composeBox.innerHTML += textToHtml(generatedReply);
    composeBox.dispatchEvent(new InputEvent("input", { bubbles: true }));

  } catch (err) {
    console.error("❌ AI Reply Error:", err);
    alert("AI Reply failed. Check console for details.");
  }
}

// ---------- Inject Buttons ----------
function injectButton() {
  if (document.querySelector('.ai-reply-button')) return;
  const toolbar = findComposeToolbar();
  if (!toolbar) return;

  const mainButton = createAIButton();
  toolbar.insertBefore(mainButton, toolbar.firstChild);

  // Container for tone selector + generate button
  const container = document.createElement('div');
  container.style.display = 'inline-flex';
  container.style.alignItems = 'center';
  container.style.marginLeft = '8px';
  container.style.gap = '6px';
  container.style.visibility = 'hidden'; // hidden by default

  // Tone selector
  const toneSelect = document.createElement('select');
  const tones = ['professional', 'friendly', 'casual', 'excited', 'nervious'];
  tones.forEach(t => {
    const option = document.createElement('option');
    option.value = t;
    option.innerText = t.charAt(0).toUpperCase() + t.slice(1);
    toneSelect.appendChild(option);
  });
  toneSelect.value = 'professional'; // default
  toneSelect.style.height = '32px';
  toneSelect.style.minWidth = '80px';
  toneSelect.style.backgroundColor = '#1a73e8';
  toneSelect.style.color = '#fff';
  toneSelect.style.border = 'none';
  toneSelect.style.borderRadius = '4px';
  toneSelect.style.fontSize = '13px';
  toneSelect.style.cursor = 'pointer';
  toneSelect.style.padding = '0 6px';

  // Generate button
  const generateBtn = document.createElement('button');
  generateBtn.innerText = 'Generate';
  generateBtn.style.cursor = 'pointer';
  generateBtn.style.height = '32px';
  generateBtn.style.minWidth = '80px';
  generateBtn.style.backgroundColor = '#1a73e8';
  generateBtn.style.color = '#fff';
  generateBtn.style.border = 'none';
  generateBtn.style.borderRadius = '4px';
  generateBtn.style.fontSize = '13px';
  generateBtn.style.padding = '0 12px';
  generateBtn.onmouseenter = () => generateBtn.style.filter = 'brightness(0.9)';
  generateBtn.onmouseleave = () => generateBtn.style.filter = 'brightness(1)';

  generateBtn.addEventListener('click', () => {
    handleAIReply(toneSelect.value);
    container.style.visibility = 'hidden'; // hide after click
  });

  container.appendChild(toneSelect);
  container.appendChild(generateBtn);
  toolbar.insertBefore(container, toolbar.firstChild.nextSibling);

  // Show/hide container when main button clicked
  mainButton.addEventListener('click', () => {
    container.style.visibility = container.style.visibility === 'hidden' ? 'visible' : 'hidden';
  });
}

// ---------- Mutation Observer to watch for compose box ----------
const observer = new MutationObserver(() => {
  const hasComposeBox = document.querySelector('.Am.Al.editable.LW-avf.tS-tW');
  if (hasComposeBox) injectButton();
});

observer.observe(document.body, { childList: true, subtree: true });
