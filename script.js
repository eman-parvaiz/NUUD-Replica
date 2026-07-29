/* mobile menu */
document.getElementById('menuBtn').addEventListener('click', () => {
  document.getElementById('sideNav').classList.add('open');
});
document.getElementById('sideNavClose').addEventListener('click', () => {
  document.getElementById('sideNav').classList.remove('open');
});

/* sale countdown timer */
function refreshSaleTimer() {
  const clockEl = document.querySelector(".sale-timer-clock");
  if (!clockEl) return;

  const now = new Date();
  const midnight = new Date();
  midnight.setHours(24, 0, 0, 0);
  const diff = midnight - now;

  const h = String(Math.floor(diff / (1000 * 60 * 60))).padStart(2, '0');
  const m = String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, '0');
  const s = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');

  clockEl.textContent = h + ":" + m + ":" + s;
}

refreshSaleTimer();
setInterval(refreshSaleTimer, 1000);

/* color swatch switcher */
document.addEventListener("DOMContentLoaded", function () {
  const colorItems = document.querySelectorAll('.color-item');
  const mainImgEl = document.getElementById('shopMainImg');
  const shopTagEl = document.getElementById('shopTag');
  const colorNameEl = document.getElementById('colorName');

  colorItems.forEach(swatch => {
    swatch.addEventListener('click', () => {
      colorItems.forEach(c => c.classList.remove('active'));
      swatch.classList.add('active');

      const imgSrc = swatch.getAttribute('data-img');
      const fallback = swatch.getAttribute('data-fallback');

      mainImgEl.src = imgSrc;
      mainImgEl.onerror = () => {
        mainImgEl.src = fallback;
      };

      const name = swatch.getAttribute('data-color');
      if (shopTagEl) shopTagEl.textContent = name;
      if (colorNameEl) colorNameEl.textContent = name;
    });
  });
});

/* footer legal accordion (mobile) */
const legalCol = document.querySelector('.footer-col-legal');
legalCol.querySelector('.footer-col-title').addEventListener('click', function () {
  legalCol.classList.toggle('open');
});

/* review video slider */
var reviewSwiper = new Swiper(".reviewSlider", {
  slidesPerView: 3,
  spaceBetween: 16,
  centeredSlides: true,
  loop: true,
  grabCursor: true,
  watchSlidesProgress: true,

  pagination: { el: ".swiper-pagination", clickable: true },

  on: {
    progress: updateSliderThumb,
    init: updateSliderThumb,
    slideChange: function () {
      pauseOffscreenClips();
      updateSliderThumb();
    }
  },

  breakpoints: {
    320: { slidesPerView: 1.6, spaceBetween: 12, centeredSlides: true },
    640: { slidesPerView: 2.2, spaceBetween: 14, centeredSlides: true },
    1024: { slidesPerView: 3, centeredSlides: true }
  }
});

function pauseOffscreenClips() {
  document.querySelectorAll('.swiper-slide').forEach(slide => {
    const clip = slide.querySelector('video');
    if (!slide.classList.contains('swiper-slide-visible')) {
      clip.pause();
      clip.currentTime = 0;
    }
  });
  document.querySelectorAll('.swiper-slide').forEach(slide => {
    if (!slide.classList.contains('swiper-slide-visible')) {
      const icon = slide.querySelector('.play-icon');
      if (icon) icon.src = "assets/icons/play.svg";
    }
  });
}

function updateSliderThumb() {
  var thumbEl = document.getElementById('sliderThumb');
  if (!reviewSwiper || !thumbEl) return;

  var slideCount = reviewSwiper.slides.length;
  var activeIndex = reviewSwiper.realIndex;
  var trackWidth = thumbEl.parentElement.offsetWidth;
  var thumbWidth = trackWidth / slideCount;
  var thumbLeft = activeIndex * thumbWidth;

  thumbEl.style.width = thumbWidth + 'px';
  thumbEl.style.left = thumbLeft + 'px';
}

document.getElementById('arrowPrev').addEventListener('click', function() { reviewSwiper.slidePrev(); });
document.getElementById('arrowNext').addEventListener('click', function() { reviewSwiper.slideNext(); });

/* drag / click the blue progress bar to scrub the video slider back and forth */
(function () {
  const trackEl = document.querySelector('.slider-track');
  const thumbEl = document.getElementById('sliderThumb');
  if (!trackEl || !thumbEl) return;

  let isDragging = false;

  function scrubToPosition(clientX) {
    const rect = trackEl.getBoundingClientRect();
    const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
    const slideCount = reviewSwiper.slides.length;
    const targetIndex = Math.round(ratio * (slideCount - 1));
    reviewSwiper.slideToLoop(targetIndex);
  }

  trackEl.addEventListener('pointerdown', (e) => {
    isDragging = true;
    trackEl.setPointerCapture(e.pointerId);
    scrubToPosition(e.clientX);
  });

  trackEl.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    scrubToPosition(e.clientX);
  });

  trackEl.addEventListener('pointerup', (e) => {
    isDragging = false;
    trackEl.releasePointerCapture(e.pointerId);
  });

  trackEl.addEventListener('pointercancel', () => {
    isDragging = false;
  });
})();

/* per-slide video play / pause / mute controls */
document.querySelectorAll('.clip-slide').forEach(clipSlide => {
  const clipVideo = clipSlide.querySelector('video');
  const playIcon = clipSlide.querySelector('.play-icon');
  const muteIcon = clipSlide.querySelector('.mute-icon');

  clipVideo.addEventListener('click', (e) => {
    e.stopPropagation();

    document.querySelectorAll('.clip-slide video').forEach(v => {
      if (v !== clipVideo) v.pause();
    });
    document.querySelectorAll('.play-icon').forEach(icon => {
      icon.src = "assets/icons/play.svg";
    });

    if (clipVideo.paused) {
      clipVideo.muted = false;
      clipVideo.play();
      playIcon.src = "assets/icons/pause.svg";
    } else {
      clipVideo.pause();
      playIcon.src = "assets/icons/play.svg";
    }
  });

  playIcon.addEventListener('click', (e) => {
    e.stopPropagation();

    document.querySelectorAll('.clip-slide video').forEach(v => {
      if (v !== clipVideo) v.pause();
    });
    document.querySelectorAll('.play-icon').forEach(icon => {
      icon.src = "assets/icons/play.svg";
    });

    if (clipVideo.paused) {
      clipVideo.muted = false;
      clipVideo.play();
      playIcon.src = "assets/icons/pause.svg";
    } else {
      clipVideo.pause();
      playIcon.src = "assets/icons/play.svg";
    }
  });

  muteIcon.addEventListener('click', (e) => {
    e.stopPropagation();
    clipVideo.muted = !clipVideo.muted;
    muteIcon.src = clipVideo.muted ? "assets/icons/mute.svg" : "assets/icons/speaker.svg";
  });
});

setTimeout(updateSliderThumb, 100);
