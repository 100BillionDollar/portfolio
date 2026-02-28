import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
} from "@/components/ui/sheet";
import RefContext, { IRefContext } from "@/context/RefContext";
import { Menu } from "lucide-react";
import { useContext, useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";

const Navbar = () => {
	const [open, setOpen] = useState<boolean>(false);
	const { projectRef, contactRef } = useContext<IRefContext>(RefContext);

	const handleScrollToSection = (ref: string) => {
		if (open) {
			setOpen(false);
		}
		if (ref === "projectRef") {
			projectRef.current?.scrollIntoView({ behavior: "smooth" });
			return;
		}
		if (ref === "contactRef") {
			contactRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
			return;
		}
	};

	const navItems = [
		{ label: "Projects", ref: "projectRef" },
		{ label: "Contact", ref: "contactRef" },
	];

	return (
		<header>
			<nav className="fixed top-0 z-150 mx-auto flex h-14 w-full max-w-screen-2xl items-center justify-between bg-[#01031a]/30 backdrop-blur-sm backdrop-filter lg:px-8">
				<motion.div
					whileHover={{ scale: 1.05 }}
					whileTap={{ scale: 0.95 }}
					transition={{ type: "spring", stiffness: 400, damping: 17 }}
				>
					<Link className="text-white" to="/">
						HK
					</Link>
				</motion.div>

				<motion.button
					onClick={() => setOpen(true)}
					className="pr-3 lg:hidden"
					whileHover={{ scale: 1.1 }}
					whileTap={{ scale: 0.9 }}
				>
					<Menu className="text-white" />
					<span className="sr-only">Open menu</span>
				</motion.button>

				<motion.ul
					className="hidden items-center justify-center lg:flex"
					initial={{ opacity: 0, y: -10 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, staggerChildren: 0.1 }}
				>
					{navItems.map((item, index) => (
						<motion.li
							key={index}
							className="mx-5"
							whileHover={{ y: -2 }}
							transition={{ duration: 0.3 }}
						>
							<motion.button
								onClick={() => handleScrollToSection(item.ref)}
								className="text-white relative px-2 py-1 group"
								whileHover={{ color: "#a5f3fc" }}
								transition={{ duration: 0.3 }}
							>
								{item.label}
								<motion.span
									className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500"
									initial={{ width: 0 }}
									whileHover={{ width: "100%" }}
									transition={{ duration: 0.3 }}
								/>
							</motion.button>
						</motion.li>
					))}
					<motion.li
						className="mx-5"
						whileHover={{ y: -2 }}
						transition={{ duration: 0.3 }}
					>
						<motion.div
							whileHover={{ color: "#a5f3fc" }}
							transition={{ duration: 0.3 }}
						>
							<Link
								to="https://drive.google.com/file/d/1kn69JwuAvfIx3Duo5dbbilJTUxFrctNH/view?usp=sharing"
								target="_blank"
								className="text-white relative px-2 py-1 group"
							>
								Resume
								<motion.span
									className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500"
									initial={{ width: 0 }}
									whileHover={{ width: "100%" }}
									transition={{ duration: 0.3 }}
								/>
							</Link>
						</motion.div>
					</motion.li>

					<motion.li
						className="mx-5"
						whileHover={{ y: -2 }}
						transition={{ duration: 0.3 }}
					>
						<motion.div
							whileHover={{ color: "#a5f3fc" }}
							transition={{ duration: 0.3 }}
						>
							<Link
								to="/blogs"
								// target="_blank"
								className="text-white relative px-2 py-1 group"
							>
								Blogs
								<motion.span
									className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500"
									initial={{ width: 0 }}
									whileHover={{ width: "100%" }}
									transition={{ duration: 0.3 }}
								/>
							</Link>
						</motion.div>
					</motion.li>
				</motion.ul>
			</nav>

			<Sheet open={open} onOpenChange={setOpen}>
				<SheetContent className="z-160! border-[#01031a] bg-[#01031a] px-6">
					<SheetHeader>
						<SheetTitle className="hidden">Sidebar</SheetTitle>
						<SheetDescription className="hidden">
							This is a sidebar
						</SheetDescription>
					</SheetHeader>
					<motion.ul
						className="mt-14 flex flex-col items-center justify-center gap-5"
						initial={{ opacity: 0, y: 10 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ staggerChildren: 0.1 }}
					>
						{navItems.map((item, index) => (
							<motion.li
								key={index}
								className="flex w-full items-center justify-center rounded-xl border border-[#FFFFFF20] py-2 text-white shadow-2xl"
								style={{
									backdropFilter: "blur(16px) saturate(180%)",
									backgroundColor: "rgba(17, 25, 40, 0.75)",
								}}
								whileHover={{ scale: 1.05, backgroundColor: "rgba(59, 130, 246, 0.2)" }}
								whileTap={{ scale: 0.98 }}
								transition={{ duration: 0.2 }}
								variants={{
									hidden: { opacity: 0, x: -20 },
									visible: { opacity: 1, x: 0 },
								}}
								initial="hidden"
								animate="visible"
							>
								<button
									onClick={() => handleScrollToSection(item.ref)}
									className="w-full"
								>
									{item.label}
								</button>
							</motion.li>
						))}
						<motion.li
							className="flex w-full items-center justify-center rounded-xl border border-[#FFFFFF20] py-2 text-white shadow-2xl"
							style={{
								backdropFilter: "blur(16px) saturate(180%)",
								backgroundColor: "rgba(17, 25, 40, 0.75)",
							}}
							whileHover={{ scale: 1.05, backgroundColor: "rgba(59, 130, 246, 0.2)" }}
							whileTap={{ scale: 0.98 }}
							transition={{ duration: 0.2 }}
							variants={{
								hidden: { opacity: 0, x: -20 },
								visible: { opacity: 1, x: 0 },
							}}
							initial="hidden"
							animate="visible"
						>
							<Link
								to="https://drive.google.com/file/d/1kn69JwuAvfIx3Duo5dbbilJTUxFrctNH/view?usp=sharing"
								target="_blank"
								className="w-full text-center"
							>
								Resume
							</Link>
						</motion.li>
					</motion.ul>
				</SheetContent>
			</Sheet>
		</header>
	);
};

export default Navbar;
