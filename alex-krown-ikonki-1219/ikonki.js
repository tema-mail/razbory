// Иконки разделов каталога ALEX KROWN – линии currentColor, работают в тёмной и светлой теме
window.AK_IKONKI = {
  man: '<path d="M8.6 4.5 4.5 6.8l1.6 3.2 2-.9V19.5h7.8V9.1l2 .9 1.6-3.2-4.1-2.3c-.6 1.1-1.9 1.8-3.4 1.8s-2.8-.7-3.4-1.8z"/>',
  woman: '<path d="M10.2 4v2.6L9 9.6 6.3 19.5h11.4L15 9.6l-1.2-3V4"/><path d="M9 9.6h6"/>',
  menshoes: '<path d="M3.5 15.8v-4.6l3-.4 2.4-2.6 2 1.5 3.6 1.2 4.8 1.6c1.4.5 2.2 1.5 2.2 2.6v.7z"/><path d="M3.5 18.3h17.9"/><path d="M3.5 15.8v2.5M21.4 15.8v2.5"/><path d="m10.6 10.9.7-1M12.6 11.6l.7-1"/>',
  womenshoes: '<path d="M5.2 8.4c1.3 3.1 3.9 4.8 7 4.8l5.4.5c2 .2 3.4 1.3 3.4 3v.5h-7.3c-3 0-5.4-1.1-7.3-2.5z"/><path d="M6.4 14.7 5.9 20.3h1.2"/>',
  firmware: '<path d="M5 19 15.4 8.6"/><path d="M15.4 8.6l3-3a1.3 1.3 0 0 0-1.9-1.9l-3 3z"/><path d="M17.4 4.9c2.2 2.1 1.7 5.1-.9 6.6-2.6 1.5-3.4 4.6-.9 7"/>',
  accessories: '<path d="M5.5 9.5h13l-1 10h-11z"/><path d="M9 9.5V8a3 3 0 0 1 6 0v1.5"/>',
  hats: '<path d="M5 15.5c0-4.1 3.1-7.3 7-7.3s7 3.2 7 7.3z"/><path d="M19 15.5h2.2c0 1.1-.9 1.7-2 1.7H5"/><path d="M12 8.2V6.8"/><path d="M12 8.2c-1.6 1.7-2.3 4.3-2.2 7.3"/>',
  perfume: '<rect x="6.5" y="10" width="11" height="10" rx="2"/><path d="M10 10V7.5h4V10"/><path d="M9.2 4h5.6v3.5H9.2z"/>',
  socks: '<path d="M7 3.5h4.6v7.4l3.2 3.2a2.4 2.4 0 0 1-3.4 3.4L7 13.1z"/><path d="M7 6h4.6"/><path d="M13.6 5.5h3.4v6.9l2.4 2.4a2.2 2.2 0 0 1-2.8 3.3"/><path d="M13.6 8h3.4"/>',
  sale: '<rect x="4.5" y="9.5" width="15" height="3.5" rx=".6"/><path d="M5.6 13v6.5h12.8V13"/><path d="M12 9.5v10"/><path d="M12 9.5c-1.2-2.8-4.3-3.6-4.3-1.6 0 1.2 2 1.6 4.3 1.6zM12 9.5c1.2-2.8 4.3-3.6 4.3-1.6 0 1.2-2 1.6-4.3 1.6z"/>'
};
window.AK_SVG = (k, size) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${window.AK_IKONKI[k]}</svg>`;
