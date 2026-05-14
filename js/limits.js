// FileBito — Usage Limits System
const DAILY_LIMIT = 5;

function getUsageKey(toolId) {
  const today = new Date().toISOString().split('T')[0];
  return 'fb_usage_' + toolId + '_' + today;
}

function getUsageCount(toolId) {
  const key = getUsageKey(toolId);
  return parseInt(localStorage.getItem(key) || '0');
}

function incrementUsage(toolId) {
  const key = getUsageKey(toolId);
  const count = getUsageCount(toolId) + 1;
  localStorage.setItem(key, count.toString());
  return count;
}

function canUseTool(toolId) {
  return getUsageCount(toolId) < DAILY_LIMIT;
}

function getRemainingUses(toolId) {
  return Math.max(0, DAILY_LIMIT - getUsageCount(toolId));
}

function checkAndUse(toolId) {
  if (!canUseTool(toolId)) {
    showLimitModal(toolId);
    return false;
  }
  incrementUsage(toolId);
  updateLimitBanner(toolId);
  return true;
}

function updateLimitBanner(toolId) {
  const banner = document.getElementById('limit-banner');
  if (!banner) return;
  const remaining = getRemainingUses(toolId);
  banner.style.display = '';
  if (remaining <= 0) {
    banner.className = 'limit-banner exhausted';
    banner.innerHTML = '🚫 ' + t('daily_limit').replace('{limit}', DAILY_LIMIT);
  } else {
    banner.className = 'limit-banner';
    banner.innerHTML = '⚡ ' + t('uses_remaining').replace('{n}', remaining);
  }
}

function showLimitModal(toolId) {
  const modal = document.createElement('div');
  modal.style.cssText = 'position:fixed;inset:0;z-index:9000;background:rgba(0,0,0,0.7);display:flex;align-items:center;justify-content:center;backdrop-filter:blur(8px)';
  modal.innerHTML = '<div style="background:var(--bg-surface);border:1px solid var(--border);border-radius:var(--radius);padding:2rem;max-width:420px;text-align:center">' +
    '<div style="font-size:3rem;margin-bottom:1rem">🔒</div>' +
    '<h3 style="font-family:var(--font-display);font-size:1.2rem;margin-bottom:0.5rem">' + t('daily_limit').replace('{limit}', DAILY_LIMIT) + '</h3>' +
    '<p style="color:var(--text-dim);font-size:0.9rem;margin-bottom:1.5rem">' + t('daily_limit_desc') + '</p>' +
    '<button onclick="this.closest(\'div\').parentElement.remove()" style="padding:0.7rem 2rem;background:var(--accent);color:white;border:none;border-radius:var(--radius-sm);font-family:var(--font-body);font-weight:600;cursor:pointer">OK</button>' +
    '</div>';
  document.body.appendChild(modal);
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.remove(); });
}

// Clean old usage data (keep only last 7 days)
(function cleanOldUsage() {
  const today = new Date();
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith('fb_usage_')) {
      const datePart = key.split('_').pop();
      const date = new Date(datePart);
      if ((today - date) > 7 * 86400000) localStorage.removeItem(key);
    }
  }
})();
