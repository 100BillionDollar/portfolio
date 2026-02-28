import { motion } from "motion/react";
import { GitHubCalendar } from "react-github-calendar";

const Contributions: React.FC = () => {
	return (
		<motion.div
			initial={{ opacity: 0, y: 30 }}
			whileInView={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.6 }}
			viewport={{ once: true, margin: "-100px" }}
		>
			<motion.h2
				className="mt-5 w-full text-center text-2xl font-semibold lg:text-3xl"
				initial={{ opacity: 0, y: -20 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.6, delay: 0.1 }}
				viewport={{ once: true }}
			>
				GitHub Contributions
			</motion.h2>

			<motion.div
				className="mt-5 flex w-full items-center justify-center px-4"
				initial={{ opacity: 0, scale: 0.95 }}
				whileInView={{ opacity: 1, scale: 1 }}
				transition={{ duration: 0.6, delay: 0.2 }}
				viewport={{ once: true }}
			>
				<GitHubCalendar
					username="100BillionDollar"
					blockSize={10}
					theme={{
						light: ["#050817", "#2e3355", "#6d73aa", "#a2a8d8", "#b2b9ff"],
						dark: ["#050817", "#2e3355", "#6d73aa", "#a2a8d8", "#b2b9ff"],
					}}
				/>
			</motion.div>
		</motion.div>
	);
};

export default Contributions;
