import { SVGProps } from "react";
import Image from "next/image";
import { images } from "@/lib/constants";

export interface AndroidProps extends SVGProps<SVGSVGElement> {
  width?: number;
  height?: number;
  src?: string;
  className?: string;
}

export default function Android({
  width = 433,
  height = 882,
  src,
  className,
}: AndroidProps) {
  return (
    <Image
      placeholder="blur"
      blurDataURL={images.favIcon.src}
      priority
      alt="Android"
      src={src!}
      width={width}
      height={height}
      className={`rounded-2xl ${className}`} />
  );
}
