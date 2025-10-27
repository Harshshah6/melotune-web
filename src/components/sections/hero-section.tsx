import * as motion from "motion/react-client";
import Android from "../ui/android";
import Image from "next/image";
import { images } from "@/lib/constants";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section id="hero" className="container mx-auto">
      <div className="sm:py-20 py-12 min-h-screen w-full overflow-hidden">
        <main className="mx-auto pt-16 sm:pt-24 md:pt-32 text-center px-4">
          <div className="">
            <motion.div
              className="motion-scale-in-[2] motion-duration-[2.00s] bg-secondary/90 text-black dark:text-white text-xl font-bold size-20 flex items-center justify-center rounded-2xl mx-auto shadow-md outline-border outline overflow-hidden"
              animate={{ width: "80px", height: "80px" }}
              initial={{ width: "200px", height: "200px" }}
              transition={{
                duration: 0.8,
                delay: 0.5,
              }}
            >
              {/* <Calendar className="size-10" /> */}
              <Image
                src={images.favIcon}
                placeholder="blur"
                blurDataURL={images.favIcon.src}
                priority
                width={1080}
                height={1080}
                alt=""
                className="size-full"
                style={{
                  maxWidth: "100%",
                  height: "auto"
                }} />
            </motion.div>
            <motion.h1
              className="mx-auto mt-2 font-bold text-2xl"
              animate={{ scale: 1, opacity: 1 }}
              initial={{ scale: 2, opacity: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.7,
                ease: [0, 0.71, 0.2, 1.01],
              }}
            >
              {`melotune.org`}
            </motion.h1>
          </div>

          <motion.div
            className="mt-12 md:mt-20"
            animate={{ y: 0, opacity: 1 }}
            initial={{ y: 50, opacity: 0 }}
            transition={{
              duration: 0.8,
              delay: 1,
              ease: [0, 0.71, 0.2, 1.01],
            }}
          >
            <h1 className="text-4xl font-bold">Welcome to Melotune</h1>
            <p className="max-w-2xl mx-auto text-lg mb-8 text-balance mt-4">
              Experience music like never before with Melotune, formerly known as SaavnMp3.
              A powerful music player that lets you discover, stream, and enjoy your favorite tunes.
            </p>
            <div className="flex flex-col md:flex-row gap-y-2 md:gap-4 w-fit mx-auto py-8 md:py-14">
              {getItOnButton({
                icon: "github.svg",
                getItOn: "Source Code",
                platform: "GitHub",
                link: "https://github.com/harshshah6/SaavnMp3-Android"
              })}
              {getItOnButton({
                icon: "github.svg",
                getItOn: "Download Latest",
                platform: "Release",
                link: "https://github.com/harshshah6/SaavnMp3-Android/releases/latest"
              })}
            </div>
            {AndroidMock()}
          </motion.div>
        </main>
      </div>
    </section>
  );
}

function getItOnButton({
  icon,
  getItOn = "GET IT ON",
  platform,
  link
}: {
  icon: string;
  getItOn?: string;
  platform: string;
  link: string;
}) {
  return (
    <Link href={link} target="_blank" className="bg-primary/20 flex gap-4 w-fit mx-auto rounded-lg py-2 px-4 hover:bg-primary/30 cursor-pointer transistion duration-300">
      <Image
        src={icon}
        className="dark:invert"
        width={40}
        height={40}
        alt=""
        style={{
          maxWidth: "100%",
          height: "auto"
        }} />
      <div className="flex flex-col">
        <span className="text-sm inline-block text-start uppercase">
          {getItOn}
        </span>
        <span className="text-xl tracking-wider font-bold inline-block text-start capitalize leading-none">
          {platform}
        </span>
      </div>
    </Link>
  );
}

export function AndroidMock() {
  const mockStyleClassName =
    "w-40 sm:w-60 h-[333px] sm:h-[500px] flex-shrink-0 duration-300 tranisition-transform overflow-auto";

  return (
    <motion.div
      className="mt-5 flex flex-nowrap items-center justify-center gap-4 sm:gap-8 h-auto sm:h-[500px] select-none"
      animate={{ y: 0, opacity: 1 }}
      initial={{ y: 50, opacity: 0 }}
      transition={{
        duration: 0.8,
        delay: 1,
        ease: [0, 0.71, 0.2, 1.01],
      }}
    >
      <Android className={mockStyleClassName} src={images.homeIcon.src} />
      <Android className={mockStyleClassName} src={images.artistIcon.src} />
      <Android className={mockStyleClassName} src={images.albumIcon.src} />
      <Android className={mockStyleClassName} src={images.searchIcon.src} />
      <Android className={mockStyleClassName} src={images.musicIcon.src} />
    </motion.div>
  );
}
