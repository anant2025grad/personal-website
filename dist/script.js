const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const typed = document.querySelector("[data-type]");
const fullText = typed.textContent;
let typingTimer;

function finishTyping() {
  window.clearTimeout(typingTimer);
  typed.textContent = fullText;
}

if (!reducedMotion.matches) {
  let character = 0;
  typed.textContent = "";
  function typeCharacter() {
    character += 1;
    typed.textContent = fullText.slice(0, character);
    if (character < fullText.length) {
      typingTimer = window.setTimeout(typeCharacter, 150);
    }
  }
  typingTimer = window.setTimeout(typeCharacter, 300);
}

if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.remove("pending");
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12 });
  for (const section of document.querySelectorAll("#projects article, .interest-list > div")) {
    section.classList.add("reveal", "pending");
    observer.observe(section);
  }
}

reducedMotion.addEventListener("change", event => {
  if (event.matches) {
    finishTyping();
    for (const section of document.querySelectorAll(".pending")) {
      section.classList.remove("pending");
    }
  }
});
