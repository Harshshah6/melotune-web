"use client";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import * as motion from "motion/react-client";

export default function FAQSection() {
  return (
    <motion.section
      className="container mx-auto px-10 flex justify-center items-center"
      animate={{ y: 0, opacity: 1 }}
      initial={{ y: 50, opacity: 0 }}
      transition={{
        duration: 0.8,
        delay: 1,
        ease: [0, 0.71, 0.2, 1.01],
      }}
    >
      <div className="w-full max-w-3xl flex flex-col gap-4 text-center mx-auto">
        <h1 className="uppercase text-base text-primary/70 font-bold w-fit mx-auto">
          FAQ
        </h1>
        <h2 className="w-fit mx-auto text-3xl sm:text-5xl text-center font-semibold mt-4 text-foreground">
          Frequently Asked Questions
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full mt-10"
        >
          <Accordion
            type="single"
            collapsible
            className="w-full px-0"
            defaultValue="1"
          >
            {AccordianItem("1", "What is Melotune?", "Melotune is a music streaming platform that offers a wide range of features to enhance your listening experience.")}
            {AccordianItem("2", "How do I get started?", "You can get started by downloading the app from the Github Releases.")}
            {AccordianItem("3", "How do I contact support?", "You can contact support by emailing us at support@melotune.org.")}
            {AccordianItem("5", "Can I use Melotune on multiple devices?", "Yes, you can use Melotune on multiple devices without signing in.")}
            {AccordianItem("6", "Is there any tracking or ads?", "Melotune does not track your listening habits or show ads.")}
            {AccordianItem("7", "Can I listen to music offline?", "Yes, you can download music for offline listening.")}
            {AccordianItem("8", "Is this app open source?", "Yes, Melotune is an open source project and is available on GitHub.")}
          </Accordion>
        </motion.div>
      </div>
    </motion.section>
  );
}

const AccordianItem = (key: string, title: string, content: string) => {
  return (
    <AccordionItem value={key} aria-label={title} title={title}>
      <AccordionTrigger className="text-base sm:text-lg">{title}</AccordionTrigger>
      <AccordionContent className="text-base sm:text-lg text-start text-muted-foreground">{content}</AccordionContent>
    </AccordionItem>
  );
};
