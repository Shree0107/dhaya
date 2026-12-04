import Image from "@/components/ui/img";
import { cn } from "@/lib/utils";

/** A still photograph in a cream frame (the frame shows while the image loads). */
export function FramedImage({
  src,
  alt,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className,
  imgClassName,
}: {
  src: string;
  alt: string;
  sizes?: string;
  className?: string;
  imgClassName?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-cream", className)}>
      <Image src={src} alt={alt} fill sizes={sizes} className={cn("object-cover", imgClassName)} />
    </div>
  );
}
