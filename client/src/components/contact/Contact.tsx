import RefContext, { IRefContext } from "@/context/RefContext";
import { useContext, useState } from "react";
import { motion } from "motion/react";
import { InteractiveHoverButton } from "../magicui/interactive-hover-button";
import ContactSheet from "./ContactSheet";

const Contact: React.FC = () => {
	const { contactRef } = useContext<IRefContext>(RefContext);
	const [open, setOpen] = useState<boolean>(false);

	return (
		<section ref={contactRef} className="px-4 pt-10 text-white">
			<div className="mx-auto max-w-6xl">
				<motion.div
					className="flex items-center justify-center"
					initial={{ opacity: 0, y: 50 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
					viewport={{ once: true, margin: "-100px" }}
				>
					<motion.div
						whileHover={{ scale: 1.05 }}
						whileTap={{ scale: 0.95 }}
						transition={{
							type: "spring",
							stiffness: 400,
							damping: 17,
						}}
					>
						<InteractiveHoverButton
							className="bg-[#0f132e5d] text-sm! backdrop-blur-3xl"
							onClick={() => setOpen(true)}
						>
							Let's Connect
						</InteractiveHoverButton>
					</motion.div>
				</motion.div>
				<ContactSheet open={open} setOpen={setOpen} />
			</div>
		</section>
	);
};

export default Contact;
