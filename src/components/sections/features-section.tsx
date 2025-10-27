import * as motion from "motion/react-client";
import React from "react";
import MockItem from "../ui/features-section-animated-mock";
import { images } from "@/lib/constants";

export default function FeaturesSection() {
  return (
    <motion.section
      className="container mx-auto px-10"
      animate={{ y: 0, opacity: 1 }}
      initial={{ y: 50, opacity: 0 }}
      transition={{
        duration: 0.8,
        delay: 1,
        ease: [0, 0.71, 0.2, 1.01],
      }}
    >
      <div className="flex flex-col gap-4 text-center mx-auto">
        <h1 className="uppercase text-base text-primary/70 font-bold w-fit mx-auto">
          Features
        </h1>
        <h2 className="w-fit mx-auto text-5xl text-center font-semibold  text-foreground">
          powerful features
        </h2>
      </div>
      <div className="max-w-7xl mx-auto px-8 lg:px-20 mt-12 flex flex-col gap-20">
        <MockItem
          imageSrc={images.homeIcon.src}
          title="Minimalist Home Screen"
          subTitle="A clean and minimalist home screen to help you focus on what matters most."
          buttonTitle="LEARN MORE"
          buttonLink="#"
          animateFromLeft={true}
        />
        <MockItem
          imageSrc={images.notificationIcon.src}
          title="Smart Notifications"
          subTitle="Stay updated with smart notifications with playback controls right in the notification shade."
          buttonTitle="LEARN MORE"
          buttonLink="#"
          animateFromLeft={false}
        />
        <MockItem
          imageSrc={images.musicIcon.src}
          title="Smart Cache Management"
          subTitle="Seamlessly manage your music library with intelligent caching."
          buttonTitle="LEARN MORE"
          buttonLink="#"
          animateFromLeft={true}
        />
        <MockItem
          imageSrc={images.linkAssistIcon.src}
          title="Deep Linking Support"
          subTitle="Easily open music links from official JioSaavn links directly in the app."
          buttonTitle="LEARN MORE"
          buttonLink="#"
          animateFromLeft={false}
        />
      </div>
    </motion.section>
  );
}
