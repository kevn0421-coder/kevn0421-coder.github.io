const mainText = "Software Developer Student at Mohawk College";
const aboutMeText = "A software development student driven by curiosity, creativity, and a strong interest in AI-powered web solutions.";

let index = 0;


function typeText() {
  const typingElem = document.getElementById("typingText");
  if (index < mainText.length) {
    typingElem.innerHTML = mainText.substring(0, index) + '<span class="caret">|</span>';
    index++;
    setTimeout(typeText, 70);
  } else {
    typingElem.innerHTML = mainText; // Remove caret after typing
    showAboutMe();
  }
}


function showAboutMe() {
  const about = document.getElementById("aboutText");
  about.innerHTML = aboutMeText;
  about.style.opacity = 1;
}

typeText();


const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  reveals.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    const revealPoint = 120;

    if (elementTop < windowHeight - revealPoint) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);