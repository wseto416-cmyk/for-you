const openLetter = document.getElementById("openLetter");
const letterSection = document.getElementById("letterSection");
const result = document.getElementById("result");
const toast = document.getElementById("toast");

openLetter.addEventListener("click", () => {
  letterSection.classList.remove("hidden");
  letterSection.scrollIntoView({ behavior: "smooth", block: "start" });
  openLetter.textContent = "You opened my heart ♡";
  openLetter.disabled = true;
  openLetter.style.opacity = ".72";
});

document.getElementById("yesBtn").addEventListener("click", () => {
  showResult(
    "💗",
    "You just made my day.",
    "Thank you for giving us a chance, Lica. Let's take things one step at a time and make something good together. ♡"
  );
});

document.getElementById("noBtn").addEventListener("click", () => {
  showResult(
    "🌷",
    "Take all the time you need.",
    "Thank you for being honest with me, Lica. You don't have to rush your answer. I'll respect whatever you decide. ♡"
  );
});

function showResult(icon, title, message) {
  document.getElementById("resultIcon").textContent = icon;
  document.getElementById("resultTitle").textContent = title;
  document.getElementById("resultText").textContent = message;
  result.classList.remove("hidden");
  result.scrollIntoView({ behavior: "smooth", block: "center" });
}

document.getElementById("backBtn").addEventListener("click", () => {
  result.classList.add("hidden");
  letterSection.scrollIntoView({ behavior: "smooth", block: "start" });
});

// A few floating hearts, purely decorative.
function makeHeart() {
  const heart = document.createElement("span");
  heart.textContent = Math.random() > .5 ? "♡" : "✦";
  heart.style.cssText = `
    position:fixed; left:${Math.random() * 100}vw; bottom:-24px;
    color:${Math.random() > .5 ? "#e99ab3" : "#d8a8c0"};
    font-size:${12 + Math.random() * 13}px; pointer-events:none;
    z-index:-1; opacity:.55; animation:floatUp ${6 + Math.random() * 4}s linear forwards;
  `;
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 10000);
}
const style = document.createElement("style");
style.textContent = "@keyframes floatUp { to { transform:translateY(-110vh) rotate(35deg); opacity:0; } }";
document.head.appendChild(style);
setInterval(makeHeart, 1100);
