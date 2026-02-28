import { motion, useMotionValue, useMotionTemplate } from "motion/react";
import { useMouseEventHandler } from "react";

export const useMouseGlow = () => {
	const mouseX = useMotionValue(0);
	const mouseY = useMotionValue(0);
	const background = useMotionTemplate`radial-gradient(circle at ${mouseX}px ${mouseY}px, rgba(59, 130, 246, 0.15), transparent 80%)`;

	const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
		const rect = e.currentTarget.getBoundingClientRect();
		mouseX.set(e.clientX - rect.left);
		mouseY.set(e.clientY - rect.top);
	};

	return { mouseX, mouseY, background, handleMouseMove };
};

export const AnimatedButton = ({
	children,
	onClick,
	className = "",
}: {
	children: React.ReactNode;
	onClick?: () => void;
	className?: string;
}) => {
	return (
		<motion.button
			onClick={onClick}
			whileHover={{ scale: 1.05, y: -2 }}
			whileTap={{ scale: 0.95 }}
			className={className}
			transition={{
				type: "spring",
				stiffness: 400,
				damping: 17,
			}}
		>
			{children}
		</motion.button>
	);
};

export const AnimatedLink = ({
	children,
	href,
	className = "",
	external = false,
}: {
	children: React.ReactNode;
	href: string;
	className?: string;
	external?: boolean;
}) => {
	return (
		<motion.a
			href={href}
			target={external ? "_blank" : "_self"}
			rel={external ? "noopener noreferrer" : ""}
			className={className}
			whileHover={{ x: 4 }}
			whileTap={{ scale: 0.95 }}
			transition={{ duration: 0.3 }}
		>
			{children}
		</motion.a>
	);
};

// Scroll reveal animation wrapper
export const ScrollReveal = ({
	children,
	delay = 0,
	duration = 0.6,
}: {
	children: React.ReactNode;
	delay?: number;
	duration?: number;
}) => {
	return (
		<motion.div
			initial={{ opacity: 0, y: 50 }}
			whileInView={{ opacity: 1, y: 0 }}
			transition={{ duration, delay }}
			viewport={{ once: true, margin: "-100px" }}
		>
			{children}
		</motion.div>
	);
};
