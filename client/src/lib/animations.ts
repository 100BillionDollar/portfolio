// Framer Motion animation variants and helpers
export const fadeInUp = {
	initial: { opacity: 0, y: 20 },
	animate: { opacity: 1, y: 0 },
	transition: { duration: 0.5 },
};

export const fadeInDown = {
	initial: { opacity: 0, y: -20 },
	animate: { opacity: 1, y: 0 },
	transition: { duration: 0.5 },
};

export const fadeIn = {
	initial: { opacity: 0 },
	animate: { opacity: 1 },
	transition: { duration: 0.5 },
};

export const scaleIn = {
	initial: { opacity: 0, scale: 0.95 },
	animate: { opacity: 1, scale: 1 },
	transition: { duration: 0.5 },
};

export const slideInLeft = {
	initial: { opacity: 0, x: -50 },
	animate: { opacity: 1, x: 0 },
	transition: { duration: 0.5 },
};

export const slideInRight = {
	initial: { opacity: 0, x: 50 },
	animate: { opacity: 1, x: 0 },
	transition: { duration: 0.5 },
};

export const staggerContainer = {
	animate: {
		transition: {
			staggerChildren: 0.1,
			delayChildren: 0.1,
		},
	},
};

export const hoverScale = {
	whileHover: { scale: 1.05 },
	whileTap: { scale: 0.98 },
	transition: { duration: 0.3 },
};

export const hoverLift = {
	whileHover: { y: -10 },
	transition: { duration: 0.3 },
};

export const rotateIn = {
	initial: { opacity: 0, rotate: -10 },
	animate: { opacity: 1, rotate: 0 },
	transition: { duration: 0.5 },
};

// Stagger animation for list items
export const listItemVariants = {
	hidden: { opacity: 0, y: 20 },
	visible: (index: number) => ({
		opacity: 1,
		y: 0,
		transition: {
			delay: index * 0.1,
			duration: 0.5,
		},
	}),
};

// Tab animation
export const tabVariants = {
	hidden: { opacity: 0, x: 10 },
	visible: {
		opacity: 1,
		x: 0,
		transition: { duration: 0.3 },
	},
	exit: {
		opacity: 0,
		x: -10,
		transition: { duration: 0.3 },
	},
};
