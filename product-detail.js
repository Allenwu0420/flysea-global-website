'use strict';
const mainImage = document.getElementById('mainImage');
const gallery = document.querySelector('.gallery');
const status = document.getElementById('photoStatus');
if (mainImage && gallery) {
  mainImage.addEventListener('error', () => { if (status) status.hidden = false; });
  mainImage.addEventListener('load', () => { if (status) status.hidden = true; });
  if (mainImage.complete && !mainImage.naturalWidth && status) status.hidden = false;
  gallery.addEventListener('click', (event) => {
    const button = event.target.closest('button.thumb');
    if (!button || !gallery.contains(button)) return;
    const photo = button.querySelector('img');
    if (!photo) return;
    mainImage.alt = photo.alt;
    mainImage.src = photo.currentSrc || photo.src;
    for (const item of gallery.querySelectorAll('button.thumb')) {
      item.setAttribute('aria-pressed', String(item === button));
    }
  });
}
