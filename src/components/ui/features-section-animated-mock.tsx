"use client";
import * as motion from "motion/react-client";
import Android from "./android";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface MockItemProps {
  imageSrc: string;
  title: string;
  subTitle: string;
  buttonTitle: string;
  buttonLink: string;
  animateFromLeft: boolean;
}

const MockItem: React.FC<MockItemProps> = ({
  imageSrc,
  title,
  subTitle,
  buttonTitle,
  buttonLink,
  animateFromLeft,
}) => {
  const mockAnimateVarients = {
    initial: {
      opacity: 0,
      x: animateFromLeft ? -100 : 100,
    },
    animate: {
      opacity: 1,
      x: 0,
      transition: {
        delay: 0.05,
      },
    },
  };

  const textAnimateVarients = {
    initial: {
      opacity: 0,
      x: animateFromLeft ? 100 : -100,
    },
    animate: (index: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: 0.05 * index,
      },
    }),
  };

  return (
    <div className={`flex flex-col-reverse ${animateFromLeft?"md:flex-row":"md:flex-row-reverse"} items-center justify-around transition-all duration-500 ease-out my-8 md:my-0`}>
      <motion.div
        className="flex items-center justify-center mt-8 md:mt-0"
        variants={mockAnimateVarients}
        initial="initial"
        whileInView="animate"
      >
        <Android
          src={imageSrc}
          className="w-40 sm:w-60 shrink-0 duration-300 tranisition-transform overflow-auto"
        />
      </motion.div>
      <div className="flex flex-col gap-4 md:max-w-[47%]">
        <motion.h2
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-center md:text-start break-keep"
          variants={textAnimateVarients}
          initial="initial"
          whileInView={"animate"}
          custom={1}
        >
          {title}
        </motion.h2>
        <motion.p
          className="text-primary/70 text-xl md:text-2xl text-center md:text-start"
          variants={textAnimateVarients}
          initial="initial"
          whileInView={"animate"}
          custom={2}
        >
          {subTitle}
        </motion.p>
        <motion.div
        className="w-fit mx-auto md:mx-0"
          variants={textAnimateVarients}
          initial="initial"
          whileInView={"animate"}
          custom={3}
        >
          <Link
            href={buttonLink}
            className={cn(
              "flex items-center justify-center whitespace-nowrap text-sm font-medium text-black",
              "bg-secondary hover:bg-primary/10 px-4 py-2 h-10 rounded-full shadow-sm outline-[0.1] outline-border",
              "dark:text-white",
              "md:flex w-fit"
            )}
          >
            {buttonTitle}
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default MockItem;
