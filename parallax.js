/* Week 7: Community Book Exchange — scroll-based parallax.
   Adapted from the course's Video 3 demonstration. */

// Select the library photograph and its responsive image frame.
const parallaxImage = document.querySelector(".hero-image");
const parallaxFrame = document.querySelector(".hero-image-frame");
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

function parallax() {
  if (!parallaxImage || !parallaxFrame) return;

  // Disable movement for visitors who prefer reduced motion.
  if (motionPreference.matches) {
    parallaxFrame.classList.remove("is-parallax-active");
    parallaxImage.style.top = "";
    return;
  }

  parallaxFrame.classList.add("is-parallax-active");

  // Read the vertical scroll position and the height of the image frame.
  const scrolled = Math.max(0, window.scrollY);
  const maxOffset = parallaxFrame.clientHeight * 0.15;

  // Offset 15% of page scrolling, capped to keep the frame covered.
  // Unlike the demo's fixed background, this image scrolls with its frame.
  // A downward offset makes it travel upward more slowly than the page.
  const offset = Math.min(scrolled * 0.15, maxOffset);

  // Update the CSS top property relative to the centered starting position.
  parallaxImage.style.top = (-maxOffset + offset) + "px";
}

// Run the function whenever the visitor scrolls the page.
window.addEventListener("scroll", parallax, { passive: true });

// Recalculate after resizing or changing the reduced-motion preference.
window.addEventListener("resize", parallax);
motionPreference.addEventListener("change", parallax);

// Set the correct image position when the page first loads.
parallax();
