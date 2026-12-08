import Image from "next/image";

type LogoProps = {
  /** dark：淺底用深咖啡字；light：深底用米白字 */
  variant?: "dark" | "light";
  className?: string;
  priority?: boolean;
};

/** 手寫字標「食序」，原圖已去背並調成暖色 */
export default function Logo({ variant = "dark", className = "h-16 w-auto", priority }: LogoProps) {
  return (
    <Image
      src={variant === "dark" ? "/logo.png" : "/logo-light.png"}
      alt="食序"
      width={761}
      height={403}
      priority={priority}
      className={className}
    />
  );
}
