document.addEventListener('click', async (e) => {
  const { recording } = await chrome.storage.local.get('recording');
  if (!recording) return;

  const el = e.target;
  const name = getElementName(el);

  const step = `Click the ${name}`;
  saveStep(step);
});

document.addEventListener('change', async (e) => {
  const { recording } = await chrome.storage.local.get('recording');
  if (!recording) return;

  const el = e.target;

  if (el.tagName === 'INPUT') {
    const name = getElementName(el);
    const step = `Enter "${el.value}" in ${name}`;
    saveStep(step);
  }
});

function getElementName(el) {
  return (
    el.innerText ||
    el.placeholder ||
    el.name ||
    el.id ||
    el.className ||
    el.tagName
  );
}

async function saveStep(step) {
  const data = await chrome.storage.local.get('steps');
  const steps = data.steps || [];

  steps.push(`${steps.length + 1}. ${step}`);

  chrome.storage.local.set({ steps });
}
