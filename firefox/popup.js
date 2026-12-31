const toggle = document.getElementById('toggle');
const status = document.getElementById('status');

function updateUI() {
  browser.storage.local.get('enabled').then((result) => {
    const enabled = result.enabled !== false;
    toggle.checked = enabled;
    status.textContent = enabled
      ? 'AI Overview: escondido'
      : 'AI Overview: visível';
  });
}

toggle.addEventListener('change', () => {
  const enabled = toggle.checked;
  browser.storage.local.set({ enabled }).then(() => {
    status.textContent = enabled
      ? 'AI Overview: escondido'
      : 'AI Overview: visível';
  });
});

updateUI();