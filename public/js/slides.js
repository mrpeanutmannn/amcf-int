(() => {
  const slider = document.getElementById('slider');
  const images = slider.querySelectorAll('img');
  const caption = document.getElementById('slide-caption');
  let current = 0;
  function show(index) {
    images[current].removeAttribute('data-current');
    images[current].setAttribute('data-inactive', '');
    current = index;
    images[current].setAttribute('data-current', '');
    caption.textContent = images[current].title;
  }
  show(0);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  setInterval(() => {
    if (!document.hidden && !slider.matches(':hover')) show((current + 1) % images.length);
  }, 3000);
})();
