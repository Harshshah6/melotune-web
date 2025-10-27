import React from "react";
import * as motion from "motion/react-client";
import Android from "../ui/android";
import { images } from "@/lib/constants";

export default function ExperienceSection() {
  const mockStyleClassName =
    "w-50 sm:w-60 sm:h-[500px] flex-shrink-0 duration-300 tranisition-transform overflow-auto";

  return (
    <motion.section
      className="container mx-auto"
      animate={{ y: 0, opacity: 1 }}
      initial={{ y: 50, opacity: 0 }}
      transition={{
        duration: 0.8,
        delay: 1,
        ease: [0, 0.71, 0.2, 1.01],
      }}
    >
      <h1 className="uppercase text-base text-primary/70 font-bold w-fit mx-auto">
        Experience
      </h1>
      <h2 className="w-fit mx-auto text-3xl sm:text-5xl text-center font-semibold mt-4 text-foreground">
        an app unlike any other
      </h2>
      <motion.div
        className="mt-12 flex flex-wrap gap-4 items-center justify-center"
        animate={{ y: 0, opacity: 1 }}
        initial={{ y: 50, opacity: 0 }}
        transition={{
          duration: 0.8,
          delay: 1,
          ease: [0, 0.71, 0.2, 1.01],
        }}
      >
        <Android
          className={mockStyleClassName}
          src={images.musicMoreIcon.src}
        />
        <Android
          className={mockStyleClassName}
          src={images.settingsIcon.src}
        />
        <Android
          className={mockStyleClassName}
          src={images.downloadsIcon.src}
        />
      </motion.div>
    </motion.section>
  );
}
