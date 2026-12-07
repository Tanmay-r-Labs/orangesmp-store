(function () {
  const copyBtn = document.getElementById('tbx-copy-ip');
  const copyLabel = document.getElementById('tbx-copy-label');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      const ip = copyBtn.getAttribute('data-ip') || 'play.orangesmp.fun';
      if (navigator.clipboard) {
        navigator.clipboard.writeText(ip).catch(function () {});
      }
      if (copyLabel) {
        copyLabel.textContent = 'IP Copied!';
        setTimeout(function () {
          copyLabel.textContent = 'Copy IP';
        }, 1800);
      }
    });
  }

  // Promo Code Copy Buttons
  const promoChips = document.querySelectorAll('.tbx-promo-chip[data-promo]');
  promoChips.forEach(function (chip) {
    chip.dataset.label = chip.textContent || '';
    chip.addEventListener('click', function () {
      const code = chip.getAttribute('data-promo');
      if (!code) return;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(code).catch(function () {});
      }
      chip.classList.add('copied');
      chip.textContent = 'Copied ' + code + '!';
      setTimeout(function () {
        chip.classList.remove('copied');
        chip.textContent = chip.dataset.label || code;
      }, 1800);
    });
  });

  // Live Minecraft Server Player Count
  fetch('https://api.mcsrvstat.us/3/play.orangesmp.fun')
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (data) {
      const el = document.getElementById('tbx-mc-count');
      if (el && data && data.online && data.players) {
        el.textContent = String(data.players.online);
      }
    })
    .catch(function () {});

  // Live Discord Member & Online Count
  fetch('https://discord.com/api/v10/invites/QUWdsxqKVj?with_counts=true')
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (data) {
      const countEl = document.getElementById('tbx-dc-count');
      const subEl = document.getElementById('tbx-dc-sub');
      if (data && data.approximate_member_count && countEl) {
        const total = data.approximate_member_count;
        countEl.textContent = total >= 1000 ? (total / 1000).toFixed(1).replace(/\.0$/, '') + 'k' : String(total);
      }
      if (data && data.approximate_presence_count && subEl) {
        subEl.textContent = 'Join now (' + data.approximate_presence_count + ' online)';
      }
    })
    .catch(function () {});
})();
