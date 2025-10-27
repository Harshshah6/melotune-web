import { images } from "@/lib/constants";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="flex flex-col gap-y-5 rounded-lg px-7 py-5 md:px-10 container mx-auto">
      <div className="flex gap-3 flex-wrap items-center justify-between">
        <div className="flex items-center gap-x-2">
          <Image
            src={images.favIcon}
            width={1080}
            height={1080}
            className="size-7 rounded-md"
            alt="logo"
            placeholder="blur"
            blurDataURL={images.favIcon.src}
            priority
            style={{
              maxWidth: "100%",
              height: "auto"
            }} />
          <h2 className="text-lg font-bold text-foreground">Melotune</h2>
        </div>
        <div className="flex items-center justify-between text-sm font-medium tracking-tight text-muted-foreground">
          <p>Built by <Link className="text-foreground underline cursor-pointer" href="https://github.com/harshshah6">harshshah6</Link>. The source code is available on <Link className="text-foreground underline cursor-pointer" href="https://github.com/harshshah6/melotune-web">GitHub</Link>.</p>
        </div>
      </div>
    </footer>
  );
}
