const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const heroVideo = document.querySelector(".hero-photo");
const videoPlayButton = document.querySelector(".video-play");

if (heroVideo && videoPlayButton) {
  // Muted inline playback is eligible for browser autoplay. The button gives
  // visitors a way to start the preview if their browser blocks autoplay or
  // if they prefer reduced motion.
  heroVideo.muted = true;
  heroVideo.defaultMuted = true;

  async function startHeroVideo() {
    try {
      await heroVideo.play();
      videoPlayButton.hidden = true;
    } catch (error) {
      videoPlayButton.hidden = false;
    }
  }

  videoPlayButton.addEventListener("click", startHeroVideo);
  heroVideo.addEventListener("playing", () => { videoPlayButton.hidden = true; });
  heroVideo.addEventListener("pause", () => {
    if (!document.hidden && !heroVideo.ended) videoPlayButton.hidden = false;
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && heroVideo.paused && !reducedMotion.matches) startHeroVideo();
  });

  if (reducedMotion.matches) {
    heroVideo.pause();
    videoPlayButton.hidden = false;
  } else {
    startHeroVideo();
  }
}

const slider = document.querySelector(".slider");

if (slider) {
  const track = slider.querySelector(".slides");
  const slides = Array.from(track.children);
  const dots = Array.from(slider.querySelectorAll(".slider-dots button"));
  const previous = slider.querySelector(".prev");
  const next = slider.querySelector(".next");
  const count = slider.querySelector(".slider-count");

  if (slides.length) {
    const gap = () => parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = () => slides[0].getBoundingClientRect().width + gap();
    const visibleCount = () => Math.max(1, Math.min(slides.length, Math.round((track.clientWidth + gap()) / step())));
    const maxIndex = () => Math.max(0, slides.length - visibleCount());
    const currentIndex = () => Math.min(maxIndex(), Math.round(track.scrollLeft / step()));
    const number = (value) => String(value).padStart(2, "0");

    function go(index) {
      track.scrollTo({ left: Math.max(0, Math.min(maxIndex(), index)) * step() });
    }

    function update() {
      const index = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2 ? maxIndex() : currentIndex();
      const lastVisible = Math.min(slides.length, index + visibleCount());
      dots.forEach((dot, position) => {
        dot.hidden = position > maxIndex();
        dot.setAttribute("aria-current", String(position === index));
      });
      previous.disabled = index === 0;
      next.disabled = index === maxIndex();
      count.textContent = visibleCount() > 1
        ? `${number(index + 1)}–${number(lastVisible)} / ${number(slides.length)}`
        : `${number(index + 1)} / ${number(slides.length)}`;
    }

    let scrollRafId = 0;
    previous.addEventListener("click", () => go(currentIndex() - 1));
    next.addEventListener("click", () => go(currentIndex() + 1));
    dots.forEach((dot, index) => dot.addEventListener("click", () => go(index)));
    track.addEventListener("scroll", () => {
      if (scrollRafId) return;
      scrollRafId = requestAnimationFrame(() => {
        scrollRafId = 0;
        update();
      });
    });
    track.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") { event.preventDefault(); go(currentIndex() + 1); }
      if (event.key === "ArrowLeft") { event.preventDefault(); go(currentIndex() - 1); }
    });
    window.addEventListener("resize", update);
    update();
  }
}

const walkthroughFacade = document.querySelector(".walkthrough-facade");

if (walkthroughFacade) {
  walkthroughFacade.addEventListener("click", (event) => {
    const videoId = walkthroughFacade.dataset.youtubeId;
    if (!videoId) return;
    event.preventDefault();

    const iframe = document.createElement("iframe");
    iframe.className = "walkthrough-video";
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
    iframe.title = "MatchPlant dashboard walkthrough";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;

    walkthroughFacade.replaceWith(iframe);
    iframe.focus();
  });
}
