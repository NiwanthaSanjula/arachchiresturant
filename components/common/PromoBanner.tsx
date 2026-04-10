"use client"
import { MdDeliveryDining } from "react-icons/md";
import { IoClose } from "react-icons/io5";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";


const PromoBanner = () => {

    const [isVisible, setIsVisible] = useState(true)

    return (
        <AnimatePresence>
            {isVisible && (<motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="sticky top-0 right-0 left-0 bg-primary flex items-center justify-between gap-2 py-2 px-6 text-dark text-center text-sm font-medium z-50 "
            >
                <div className="flex items-center justify-center gap-2 grow tracking-wider">
                    Free delivery on orders over $50
                    <MdDeliveryDining size={20} />
                </div>

                <button
                    onClick={() => setIsVisible(false)}
                    className="cursor-pointer hover:opacity-50 transition-all duration-300"
                >
                    <IoClose size={20} />
                </button>
            </motion.div>)}
        </AnimatePresence>
    )
}

export default PromoBanner