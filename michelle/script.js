
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");

const BRUSH_SIZE = 6;
const ERASER_SIZE = 20;

function useBrush() {
  ctx.globalCompositeOperation = "source-over";
  ctx.strokeStyle = "black";
  ctx.lineWidth = BRUSH_SIZE;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
}

function useEraser() {
  ctx.globalCompositeOperation = "destination-out";
  ctx.lineWidth = ERASER_SIZE;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
}

function resize() {
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;
  useBrush();
}

resize();

let drawing = false;

canvas.addEventListener("pointerdown", e => {
  drawing = true;
  ctx.beginPath();
  ctx.moveTo(e.offsetX, e.offsetY);
});

canvas.addEventListener("pointermove", e => {
  if (!drawing) return;
  ctx.lineTo(e.offsetX, e.offsetY);
  ctx.stroke();
});

window.addEventListener("pointerup", () => drawing = false);
document.querySelector(".paintbrush").addEventListener("click", useBrush);
document.querySelector(".eraser").addEventListener("click", useEraser);


document.querySelector(".clear").addEventListener("click", () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});
