// THE TRIP: moves the dot from stop to stop and changes the words.

// One entry per stop. x and y match the positions in style.css.
const stops = [
  { x: 2,  y: 72, who: "Your browser asks", says: "“Where is adamdoescyber.com?”" },
  { x: 21, y: 22, who: "The resolver says", says: "“I look up addresses for you. Give me a moment.”" },
  { x: 40, y: 66, who: "The root says",     says: "“I don’t know, but I know who runs .com. Ask them.”" },
  { x: 60, y: 18, who: ".com says",         says: "“Cloudflare keeps its records. You can trust their signature.”" },
  { x: 79, y: 64, who: "Cloudflare says",   says: "“It’s at 185.199.108.153. Here’s my signature.”" },
  { x: 98, y: 26, who: "GitHub says",       says: "“Got it. Here’s the page.” And now you’re here." }
];
const lastStop = stops.length - 1;
const waitTime = 2800; // milliseconds at each stop

// Find the parts of the page we need to change
const dot = document.getElementById("dot");
const lineDone = document.getElementById("line-done");
const who = document.getElementById("who");
const says = document.getElementById("says");
const playButton = document.getElementById("play");
const stopButtons = document.querySelectorAll(".stop");

let current = 0;    // which stop we're on
let timer = null;   // null means the trip is paused

// Show one stop: move the dot, draw the line, change the words
function show(number) {
  current = number;
  const stop = stops[number];

  dot.style.left = stop.x + "%";
  dot.style.top = stop.y + "%";
  lineDone.setAttribute("points", stops.slice(0, number + 1).map(s => s.x + "," + s.y).join(" "));

  // textContent treats the words as plain text, never as code
  who.textContent = stop.who;
  says.textContent = stop.says;

  stopButtons.forEach((button, i) => {
    button.classList.toggle("visited", i <= number);
    button.setAttribute("aria-pressed", String(i === number));
  });
  updatePlayButton();
}

function updatePlayButton() {
  if (timer !== null) playButton.textContent = "Pause";
  else if (current === lastStop) playButton.textContent = "Replay the trip";
  else playButton.textContent = "Play the trip";
}

function pause() {
  clearInterval(timer);
  timer = null;
  updatePlayButton();
}

function play() {
  clearInterval(timer);
  timer = setInterval(() => {
    if (current + 1 >= lastStop) pause();   // this is the final move, so stop the timer
    show(current + 1);
  }, waitTime);
  updatePlayButton();
}

// What happens when someone clicks
playButton.addEventListener("click", () => {
  if (timer !== null) { pause(); return; }
  if (current === lastStop) show(0);
  play();
});
stopButtons.forEach((button, i) => {
  button.addEventListener("click", () => { pause(); show(i); });
});

// Start: play by itself, unless the visitor has turned animation off
show(0);
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) play();
