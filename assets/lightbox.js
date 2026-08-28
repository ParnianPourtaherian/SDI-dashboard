/* ============================================================
   Lightbox for map thumbnails — click any .thumb img to view it
   at full resolution. Works with images added dynamically
   (e.g. country.html's cluster/map cards) via event delegation.
   ============================================================ */

(function () {
  function init() {
    const overlay = document.createElement('div');
    overlay.className = 'lightbox-overlay';
    overlay.innerHTML = `
      <span class="lightbox-close" aria-label="Close">&times;</span>
      <img class="lightbox-img" alt="">
      <div class="lightbox-caption"></div>
    `;
    document.body.appendChild(overlay);

    const lbImg = overlay.querySelector('.lightbox-img');
    const lbCaption = overlay.querySelector('.lightbox-caption');

    function openLightbox(src, alt) {
      lbImg.src = src;
      lbImg.alt = alt || '';
      lbCaption.textContent = alt || '';
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
      lbImg.src = '';
    }

    overlay.addEventListener('click', closeLightbox);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });

    // Event delegation: catches images added after page load (e.g. country.html)
    document.addEventListener('click', (e) => {
      const img = e.target.closest('.thumb img');
      if (img) {
        e.stopPropagation();
        openLightbox(img.getAttribute('src'), img.getAttribute('alt'));
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
