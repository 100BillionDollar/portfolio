import { motion } from "motion/react";
import Socials from "../socials/Socials";

const Footer = () => {
	return (
		<footer className="pt-10">
			<div className="mx-auto w-full max-w-7xl px-4 sm:px-7 md:px-12 lg:px-16">
				<motion.div
					className="flex flex-col items-center justify-center gap-6 py-6 sm:flex-row sm:justify-between"
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
					viewport={{ once: true, margin: "-100px" }}
				>
					<motion.span
						className="text-muted-foreground order-last block text-center text-sm md:order-first"
						variants={{
							hidden: { opacity: 0 },
							show: { opacity: 1 },
						}}
						initial="hidden"
						whileInView="show"
						transition={{ duration: 0.5, delay: 0.1 }}
						viewport={{ once: true }}
					>
						Made with ❤ by Avijit Dey
					</motion.span>
					<Socials />
				</motion.div>
			</div>
		</footer>
	);
};

export default Footer;
