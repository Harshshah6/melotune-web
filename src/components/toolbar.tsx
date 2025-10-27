import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { ModeToggle } from "./mode-toggle";
import Image from "next/image";
import { images } from "@/lib/constants";
import { GithubIcon } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="w-full min-h-12 sticky top-0 z-50 bg-background/60 backdrop-blur py-2">
      <div className="flex justify-between items-center container mx-auto p-3 md:p-2">
        <Link
          href=""
          title="brand-logo"
          className="relative mr-6 flex items-center space-x-2"
        >
          {/* <Calendar /> */}
          <Image
            src={images.favIcon}
            width={1080}
            height={1080}
            className="size-8 rounded-md"
            alt="logo"
            placeholder="blur"
            blurDataURL={images.favIcon.src}
            priority
            style={{
              maxWidth: "100%",
              height: "auto"
            }} />
          <span className="font-bold text-xl">Melotune</span>
        </Link>

        <div className="flex space-x-4 items-center justify-center">
          <Link
            href="https://github.com/harshshah6/SaavnMp3-Android.git"
            target="_blank"
            className={cn(
              "flex items-center justify-center whitespace-nowrap text-sm font-medium text-black",
              "bg-secondary hover:bg-secondary/90 p-2 h-10 rounded-full shadow-sm outline outline-border",
              "dark:text-white",
              "hidden md:flex"
            )}
          >
            <GithubIcon />
          </Link>
          <Link
            href="https://github.com/harshshah6/SaavnMp3-Android/releases/latest"
            target="_blank"
            className={cn(
              "flex items-center justify-center whitespace-nowrap text-sm font-medium text-black",
              "bg-secondary hover:bg-secondary/90 px-4 py-2 h-10 rounded-full shadow-sm outline outline-border",
              "dark:text-white",
              "hidden md:flex"
            )}
          >
            Download
          </Link>
          <ModeToggle />
        </div>
      </div>
    </nav>
  );
}
