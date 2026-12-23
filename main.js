import { draw } from "./render.js";
export function process(shape, color, points.x, points.y) {
	if (shape === "line") { 
		draw(color, points[0].x, points[0].y, points[1].x, points[1].y);
	} else if (shape === "rectangle") {
		draw(color, points[0].x, points[0].y, points[1].x, points[1].y)
		draw(color, points[2].x, points[2].y, points[3].x, points[3].y)
		draw(color, points[0].x, points[0].y, points[2].x, points[2].y)
		draw(color, points[1].x, points[1].y, points[3].x, points[3].y)
	}
}
