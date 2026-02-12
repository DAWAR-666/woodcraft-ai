"use client";
import { AnimatePresence, motion } from "framer-motion";
import CircularText from "./ui/CircularText";


export const MultiStepLoaderDemo = ({loading}:{loading:boolean}) => {

  
  return (
    <AnimatePresence mode="wait">
      {loading && (
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          className="w-full h-full fixed inset-0 z-100 flex items-center justify-center backdrop-blur-2xl"
        >
          <div className="">
            <CircularText
                
                text="WOODCRAFT.AI."
                onHover="slowDown"
                spinDuration={20}
                className="custom-class w-40 h-40 text-2xl"
            /> 
          </div>

          <div className="bg-linear-to-t inset-x-0 z-20 bottom-0 bg-white dark:bg-black h-full absolute [mask-image:radial-gradient(900px_at_center,transparent_30%,white)]" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

