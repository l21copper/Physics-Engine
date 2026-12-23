const canvas = document.getElementById("mainCanvas");
const ctx = canvas.getContext("2d");
const testLine = {
  startX: 20,
  startY: 20,
  endX: 250,
  endY: 100,
  color: "black",
  width: 3
};
function drawLine(line) {
  ctx.beginPath();
  ctx.moveTo(line.startX, line.startY);
  ctx.lineTo(line.endX, line.endY);
  ctx.strokeStyle = line.color;
  ctx.lineWidth = line.width;
  ctx.stroke();
}
drawLine(testLine)
