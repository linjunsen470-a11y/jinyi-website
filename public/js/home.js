const search = document.querySelector('#mini-program');
const copyBtn = document.querySelector('#copy-program');
const input = search?.querySelector('.manual-copy input');

if (copyBtn && input) {
  let resetTimer;
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(input.value);
      const label = copyBtn.querySelector('.copy-label');
      copyBtn.dataset.copied = 'true';
      if (label) label.textContent = '已复制';
      search.querySelector('[role="status"]').textContent = '已复制，可粘贴到微信搜索';
      input.parentElement.hidden = true;
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        copyBtn.dataset.copied = 'false';
        if (label) label.textContent = '复制';
      }, 2800);
    } catch {
      input.parentElement.hidden = false;
      input.focus();
      input.select();
    }
  });
}

const bandCopyBtn = document.querySelector('#copy-program-band');
const bandState = document.querySelector('.mp-copy-state');
if (bandCopyBtn && bandState) {
  bandCopyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('岭南旺铺');
      bandState.textContent = '已复制「岭南旺铺」，可粘贴到微信搜索';
    } catch {
      bandState.textContent = '请打开微信搜索「岭南旺铺」或直接扫码';
    }
  });
}

const qrDialog = document.querySelector('#qr-dialog');
if (qrDialog && typeof qrDialog.showModal === 'function') {
  for (const trigger of document.querySelectorAll('[data-open-qr]')) {
    trigger.addEventListener('click', () => qrDialog.showModal());
  }
  const closeBtn = qrDialog.querySelector('[data-close-qr]');
  closeBtn?.addEventListener('click', () => qrDialog.close());
  qrDialog.addEventListener('click', (event) => {
    if (event.target === qrDialog) qrDialog.close();
  });
}
