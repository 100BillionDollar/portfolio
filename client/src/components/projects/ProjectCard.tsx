import { useRef, useState } from "react";
import { Link } from "react-router";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import { GithubIcon, GithubIconHandle } from "../ui/GithubIcon";
import {
	SquareArrowOutUpRightIcon,
	SquareArrowOutUpRightIconHandle,
} from "../ui/SquareArrowOutUpRightIcon";
import { hoverLift } from "@/lib/animations";

type Props = {
	project: IProject;
	index?: number;
};

const ProjectCard: React.FC<Props> = ({ project, index = 0 }) => {
	const linkRef = useRef<SquareArrowOutUpRightIconHandle>(null);
	const githubRef = useRef<GithubIconHandle>(null);
	const [isHovered, setIsHovered] = useState(false);

	const mouseX = useMotionValue(0);
	const mouseY = useMotionValue(0);
	const background = useMotionTemplate`radial-gradient(200px at ${mouseX}px ${mouseY}px, rgba(59, 130, 246, 0.1), transparent 80%)`;

	const handleMouseMove = (e: React.MouseEvent) => {
		const rect = e.currentTarget.getBoundingClientRect();
		mouseX.set(e.clientX - rect.left);
		mouseY.set(e.clientY - rect.top);
	};

	return (
		<motion.div
			initial={{ opacity: 0, y: 50 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5, delay: index * 0.1 }}
			className="blur- w-full max-w-3xl"
		>
			<motion.div
				onMouseMove={handleMouseMove}
				onMouseEnter={() => setIsHovered(true)}
				onMouseLeave={() => setIsHovered(false)}
				whileHover={{ y: -5 }}
				transition={{ duration: 0.3 }}
				className="relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0f132e5d] shadow-lg transition-all duration-300 lg:flex-row-reverse"
				style={{ background }}
			>
			{/* Image Section */}
			<motion.div
				className="relative h-52 w-full overflow-hidden lg:h-60 lg:w-[45%]"
				whileHover={{ scale: isHovered ? 1.05 : 1 }}
				transition={{ duration: 0.3 }}
			>
				<img
					src={project.image.url}
					alt={project.title}
					className="h-full w-full object-cover"
				/>
				<motion.div
					className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"
					initial={{ opacity: 0 }}
					animate={{ opacity: isHovered ? 1 : 0 }}
					transition={{ duration: 0.3 }}
				/>
			</motion.div>

			{/* Content Section */}
			<motion.div
				className="flex w-full flex-col justify-between p-6 lg:w-[55%]"
				variants={{
					hidden: { opacity: 0 },
					show: {
						opacity: 1,
						transition: {
							staggerChildren: 0.1,
							delayChildren: 0.2,
						},
					},
				}}
				initial="hidden"
				animate="show"
			>
				<motion.div
					variants={{
						hidden: { opacity: 0, y: 10 },
						show: { opacity: 1, y: 0 },
					}}
					transition={{ duration: 0.4 }}
				>
					<h3 className="mb-2 line-clamp-1 text-lg font-semibold text-white capitalize lg:text-xl">
						{project.title}
					</h3>
					<p className="mb-4 line-clamp-3 text-sm text-gray-300">
						{project.description}
					</p>
					<motion.div
						className="mb-4 flex flex-wrap gap-2"
						variants={{
							hidden: { opacity: 0 },
							show: {
								opacity: 1,
								transition: {
									staggerChildren: 0.05,
								},
							},
						}}
					>
						{project.tools.map((tool) => (
							<motion.span
								key={tool._id}
								variants={{
									hidden: { opacity: 0, scale: 0.8 },
									show: { opacity: 1, scale: 1 },
								}}
								whileHover={{ scale: 1.1 }}
								className="rounded-full bg-indigo-600/20 px-2 py-1 text-xs text-indigo-300 transition-colors hover:bg-indigo-600/40"
							>
								{tool.text}
							</motion.span>
						))}
					</motion.div>
				</motion.div>

				<motion.div
					className="mt-2 flex items-center gap-4"
					variants={{
						hidden: { opacity: 0, y: 10 },
						show: { opacity: 1, y: 0 },
					}}
					transition={{ duration: 0.4, delay: 0.3 }}
				>
					{project.live_link && (
						<motion.div
							whileHover={{ x: 4 }}
							whileTap={{ scale: 0.95 }}
						>
							<Link
								to={project.live_link}
								target="_blank"
								rel="noopener noreferrer"
								className="flex items-center gap-1 text-sm text-indigo-400 transition-colors hover:text-indigo-300"
								onMouseEnter={() => linkRef.current?.startAnimation()}
								onMouseLeave={() => linkRef.current?.stopAnimation()}
							>
								Live <SquareArrowOutUpRightIcon ref={linkRef} size={14} />
							</Link>
						</motion.div>
					)}
					{project.github_link && (
						<motion.div
							whileHover={{ x: 4 }}
							whileTap={{ scale: 0.95 }}
						>
							<Link
								to={project.github_link}
								target="_blank"
								rel="noopener noreferrer"
								className="flex items-center gap-1 text-sm text-gray-400 transition-colors hover:text-white"
								onMouseEnter={() => githubRef.current?.startAnimation()}
								onMouseLeave={() => githubRef.current?.stopAnimation()}
							>
								GitHub <GithubIcon ref={githubRef} size={14} />
							</Link>
						</motion.div>
					)}
				</motion.div>
			</motion.div>
			</motion.div>
		</motion.div>
	);
};

export default ProjectCard;
