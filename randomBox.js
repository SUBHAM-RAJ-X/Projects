const main = document.querySelector("main");
const overlay = document.querySelector("#overlay");
const btn = document.querySelector("button");
const timer = document.querySelector("#timer");
const scoree = document.querySelector("#score");

const box = document.createElement("div");
box.classList.add("box");

let time = 0;
let interval;
let score = 0;

const randomColor = () => {
  let r = Math.floor(Math.random() * 256);
  let g = Math.floor(Math.random() * 256);
  let b = Math.floor(Math.random() * 256);
  return `rgb(${r},${g},${b})`;
};

const randomBox = () => {
  box.style.backgroundColor = randomColor();
  main.append(box);

  let mainH = main.clientHeight - box.offsetHeight;
  let mainW = main.clientWidth - box.offsetWidth;

  const ry = Math.random() * mainH;
  const rx = Math.random() * mainW;

  box.style.top = `${ry}px`;
  box.style.left = `${rx}px`;
};

btn.addEventListener("click", () => {
  //   randomBox();

  clearInterval(interval);

  interval = setInterval(() => {
    randomBox();
    time += 1;

    timer.textContent = time;
  }, 1000);

  setTimeout(() => {
    clearInterval(interval);
    overlay.style.display = "flex";
  }, 10000);
});
box.addEventListener("click", () => {
  score += 1;
  scoree.textContent = score;
});
