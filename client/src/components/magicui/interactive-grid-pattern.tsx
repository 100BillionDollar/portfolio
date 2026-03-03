import { cn } from "@/lib/utils";
import React, { useMemo, useState } from "react";

/**
 * InteractiveGridPattern is a component that renders a grid pattern with interactive squares.
 *
 * @param width - The width of each square.
 * @param height - The height of each square.
 * @param squares - The number of squares in the grid. The first element is the number of horizontal squares, and the second element is the number of vertical squares.
 * @param className - The class name of the grid.
 * @param squaresClassName - The class name of the squares.
 */
interface InteractiveGridPatternProps extends React.SVGProps<SVGSVGElement> {
	width?: number;
	height?: number;
	squares?: [number, number]; // [horizontal, vertical]
	className?: string;
	squaresClassName?: string;
	// optional color tokens to override default stroke/fill
	strokeColor?: string;
	fillColor?: string;
}

/**
 * The InteractiveGridPattern component.
 *
 * @see InteractiveGridPatternProps for the props interface.
 * @returns A React component.
 */
export function InteractiveGridPattern({
	width = 50,
	height = 50,
	squares = [40, 40],
	className,
	squaresClassName,
	strokeColor = "text-cyan-500/20",
	fillColor = "text-cyan-400/10",
	...props
}: InteractiveGridPatternProps) {
	const [horizontal, vertical] = squares;
	const [hoveredSquare, setHoveredSquare] = useState<number | null>(null);

	// Memoized grid square positions
	const squaresArray = useMemo(() => {
		return Array.from({ length: horizontal * vertical }).map((_, index) => {
			const x = (index % horizontal) * width;
			const y = Math.floor(index / horizontal) * height;
			return { index, x, y };
		});
	}, [horizontal, vertical, width, height]);

	return (
		<svg
			width={width * horizontal}
			height={height * vertical}
			className={cn(
				"absolute inset-0 h-full w-full stroke-current",
				strokeColor,
				className,
			)}
			{...props}
		>
			{squaresArray.map(({ index, x, y }) => (
				<rect
					key={index}
					x={x}
					y={y}
					width={width}
					height={height}
						className={cn(
							"transition-all duration-200 ease-in-out fill-current",
							hoveredSquare === index ? "scale-105" : "",
							fillColor,
							squaresClassName,
						)}
					onMouseEnter={() => {
						if (hoveredSquare !== index) setHoveredSquare(index);
					}}
					onMouseLeave={() => setHoveredSquare(null)}
				/>
			))}
		</svg>
	);
}
