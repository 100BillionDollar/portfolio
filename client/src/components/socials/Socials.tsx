import { Link } from "react-router";
import { motion } from "motion/react";
import { FacebookIcon } from "../ui/FacebookIcon";
import { GithubIcon } from "../ui/GithubIcon";
import { LinkedInIcon } from "../ui/LinkedinIcon";
import { TwitterIcon } from "../ui/TwitterIcon";

const Socials: React.FC = () => {
	const socialLinks = [
		// {
		// 	name: "X/Twitter",
		// 	url: "https://twitter.com/Avijit07x",
		// 	icon: TwitterIcon,
		// },
		{
			name: "LinkedIn",
			url: "https://www.linkedin.com/in/hritik-kumar-643770201/",
			icon: LinkedInIcon,
		},
		// {
		// 	name: "Facebook",
		// 	url: "https://www.facebook.com/Avijit07x/",
		// 	icon: FacebookIcon,
		// },
		{
			name: "GitHub",
			url: "https://github.com/100BillionDollar/",
			icon: GithubIcon,
		},
	];

	return (
		<motion.div
			className="order-first flex flex-wrap items-center justify-center gap-6 text-sm md:order-last"
			variants={{
				hidden: { opacity: 0 },
				show: {
					opacity: 1,
					transition: {
						staggerChildren: 0.1,
					},
				},
			}}
			initial="hidden"
			whileInView="show"
			viewport={{ once: true }}
		>
			{socialLinks.map((social, index) => {
				const Icon = social.icon;
				return (
					<motion.div
						key={index}
						variants={{
							hidden: { opacity: 0, y: 10 },
							show: { opacity: 1, y: 0 },
						}}
						whileHover={{ scale: 1.2, rotate: 10 }}
						whileTap={{ scale: 0.9 }}
						transition={{
							type: "spring",
							stiffness: 400,
							damping: 17,
						}}
					>
						<Link
							to={social.url}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={social.name}
							className="text-muted-foreground flex items-center justify-center transition-colors hover:text-white duration-300"
						>
							<Icon size={social.name === "X/Twitter" ? 17 : 18} />
						</Link>
					</motion.div>
				);
			})}
		</motion.div>
	);
};

export default Socials;
