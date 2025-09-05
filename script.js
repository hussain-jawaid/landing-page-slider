const slidesData = [
  {
    slideTag: "Startup 3",
    slideHeading: "Forget About Code",
    slideContent: `Startup Framework gives you complete freedom over your creative process — you don't
                            have to think about any technical aspects. There are no limits and absolutely no
                            coding.`,
  },
  {
    slideTag: "Design Tools",
    slideHeading: "Create Without Limits",
    slideContent: `Our platform empowers you to design stunning websites with ease.
                            No prior experience required — just your imagination and our intuitive tools.`,
  },
  {
    slideTag: "Productivity",
    slideHeading: "Work Smarter, Not Harder",
    slideContent: `Boost your workflow with features designed to save you time and effort.
                            Automate repetitive tasks and focus on what truly matters.`,
  },
  {
    slideTag: "Collaboration",
    slideHeading: "Teamwork Made Easy",
    slideContent: `Invite your team and collaborate in real-time.
                            Share feedback, assign tasks, and achieve your goals together.`,
  },
  {
    slideTag: "Support",
    slideHeading: "We're Here to Help",
    slideContent: `Our dedicated support team is available 24/7 to assist you.
                            Get answers quickly and keep your projects moving forward.`,
  },
];

const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const slideTag = document.getElementById("slide-tag");
const slideHeading = document.getElementById("slide-heading");
const slideContent = document.getElementById("slide-content");
const slidesDots = document.getElementById("slides-dots");
const slidesContainer = document.getElementById("slides");
let slideNumber = 0;
const dotButtons = [];

function showContent(slideNum) {
  const slide = slidesData[slideNum];
  // fade-out, swap content, fade-in
  slidesContainer.classList.add("fade");
  window.requestAnimationFrame(() => {
    setTimeout(() => {
      slideTag.textContent = slide.slideTag;
      slideHeading.textContent = slide.slideHeading;
      slideContent.textContent = slide.slideContent;
      slidesContainer.classList.remove("fade");
    }, 150);
  });
  updateActiveDot();
  updateButtonsState();
}

prevBtn.addEventListener("click", () => {
  if (slideNumber === 0) {
    return;
  }
  slideNumber--;
  showContent(slideNumber);
});

nextBtn.addEventListener("click", () => {
  if (slideNumber === slidesData.length - 1) {
    return;
  }
  slideNumber++;
  showContent(slideNumber);
});

for (let i = 0; i < slidesData.length; i++) {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.addEventListener("click", () => {
    slideNumber = i;
    showContent(slideNumber);
  });
  slidesDots.appendChild(dot);
  dotButtons.push(dot);
}

function updateActiveDot() {
  dotButtons.forEach((btn, idx) => {
    if (idx === slideNumber) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

function updateButtonsState() {
  prevBtn.disabled = slideNumber === 0;
  nextBtn.disabled = slideNumber === slidesData.length - 1;
}

// initialize first slide and active dot
showContent(slideNumber);

// keyboard navigation
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") {
    if (!prevBtn.disabled) prevBtn.click();
  } else if (e.key === "ArrowRight") {
    if (!nextBtn.disabled) nextBtn.click();
  }
});

// touch swipe navigation on the slider region
let touchStartX = null;
const slider = document.getElementById("slider");
slider.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].clientX;
});
slider.addEventListener("touchend", (e) => {
  if (touchStartX === null) return;
  const delta = e.changedTouches[0].clientX - touchStartX;
  const threshold = 40;
  if (delta > threshold) {
    if (!prevBtn.disabled) prevBtn.click();
  } else if (delta < -threshold) {
    if (!nextBtn.disabled) nextBtn.click();
  }
  touchStartX = null;
});
