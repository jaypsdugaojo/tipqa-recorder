const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const copyBtn = document.getElementById('copy');
const statusEl = document.getElementById('status');
const outputEl = document.getElementById('output');
const stepCountEl = document.getElementById('step-count');
const copyMsg = document.getElementById('copy-msg');

function refreshSteps() {
  chrome.storage.local.get(['steps', 'recording'], (data) => {
    const steps = data.steps || [];
    outputEl.textContent = steps.length ? steps.join('\n') : '(no steps yet)';
    stepCountEl.textContent = `Steps recorded: ${steps.length}`;
    copyBtn.disabled = steps.length === 0;

    if (data.recording) {
      statusEl.textContent = '● Recording...';
      statusEl.className = 'recording';
      startBtn.disabled = true;
      stopBtn.disabled = false;
    } else {
      statusEl.textContent = steps.length ? 'Status: Stopped' : 'Status: Idle';
      statusEl.className = steps.length ? 'stopped' : '';
      startBtn.disabled = false;
      stopBtn.disabled = true;
    }
  });
}

startBtn.onclick = () => {
  chrome.storage.local.set({ recording: true, steps: [] }, refreshSteps);
};

stopBtn.onclick = () => {
  chrome.storage.local.set({ recording: false }, refreshSteps);
};

copyBtn.onclick = () => {
  chrome.storage.local.get('steps', (data) => {
    navigator.clipboard.writeText((data.steps || []).join('\n')).then(() => {
      copyMsg.style.display = 'inline';
      setTimeout(() => { copyMsg.style.display = 'none'; }, 2000);
    });
  });
};

// Poll for new steps while recording
setInterval(() => {
  chrome.storage.local.get('recording', (data) => {
    if (data.recording) refreshSteps();
  });
}, 1000);

// Load initial state
refreshSteps();
