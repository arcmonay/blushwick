import Image from "next/image";

type BrandLogoProps = {
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
};

export function BrandLogo({
  width = 48,
  height = 48,
  priority = false,
  className = "",
}: BrandLogoProps) {
  return (
    <Image
      src="/logo.png"
      alt="Blushwick"
      width={width}
      height={height}
      priority={priority}
      className={`brand-logo ${className}`.trim()}
    />
  );
}
