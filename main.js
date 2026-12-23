import { draw } from "./render.js";
export function process(shape, color, startX, startY, endX, endY) {
	if (shape === "line") {
		draw(color, startX, startY, endX, endY);
	} else console.error("Invalid!");
}
