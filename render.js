const canvas = document.getElementById("mainCanvas");
const ctx = canvas.getContext("2d");
export function draw(color, startX, startY, endX, endY) {
	ctx.beginPath();
	ctx.moveTo(startX, startY);
	ctx.lineTo(endX, endY);
	ctx.strokeStyle = color;
	ctx.lineWidth = 3;
	ctx.stroke();
}
