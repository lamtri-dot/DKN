const img = document.getElementById("hugImage");

img.addEventListener("click", () => {
  for (let i = 0; i < 7; i++) {
    create("💖", "heart");
    create("ôm nèeee 🤍", "bubble");
  }
});

function create(text, cls) {
  const el = document.createElement("div");
  el.className = cls;
  el.innerText = text;

  el.style.left = 120 + Math.random() * 80 - 40 + "px";
  el.style.top = 200 + Math.random() * 20 + "px";

  document.querySelector(".container").appendChild(el);
  setTimeout(() => el.remove(), 2000);
}
