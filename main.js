import { draw } from "./render.js";
export function process(shape, color, points) {
	if (shape === "line") { 
		draw(color, points[0], points[1]);
	} else if (shape === "rectangle") {
		draw(color, points[0], points[1])
		draw(color, points[0], points[2])
		draw(color, points[1], points[3])
	}
}
