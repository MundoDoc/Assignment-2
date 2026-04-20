const canvas = document.getElementById("canvas");
const body = document.querySelector("body");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;


let prevX = null;
let prevY = null;
let isDrawing = false;


const ctx = canvas.getContext("2d");
ctx.strokeStyle = "black";
ctx.lineWidth = 3;

const colors = document.querySelectorAll(".colr");
colors.forEach(colorBtn => {
    colorBtn.addEventListener("click", () => {
        const selectedColor = colorBtn.dataset.colr;
        ctx.strokeStyle = selectedColor;
    });
});

const cBtn = document.querySelector(".clear");
cBtn.addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
});

window.addEventListener("mousedown", (e) => isDrawing = true);
window.addEventListener("mouseup", (e) => isDrawing = false);

window.addEventListener("mousemove", (e) => {
    if(prevX == null || prevY == null || !isDrawing) {
        prevX = e.clientX;
        prevY = e.clientY;
        return
    } 

    let currX = e.clientX;
    let currY = e.clientY;

    ctx.beginPath();
    ctx.moveTo(prevX, prevY);
    ctx.lineTo(currX, currY);
    ctx.stroke();

    prevX = currX;
    prevY = currY;
});

