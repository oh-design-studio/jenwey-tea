import Image from "next/image";

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
  intensity?: number;
}

export function ParallaxImage({
  src,
  alt,
  className = "relative h-[52vh] sm:h-[62vh] min-h-[340px] sm:min-h-[440px] overflow-hidden",
  imageClassName = "object-cover object-center",
  sizes = "(min-width: 1024px) 33vw, 100vw",
  priority = false,
  intensity: _intensity,
}: ParallaxImageProps) {
  void _intensity;

  return (
    <div className={`${className} overflow-hidden`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={imageClassName}
      />
    </div>
  );
}
