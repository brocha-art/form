import Image from "next/image";

export default function BrochaLogo() {
  return (
    <Image
      src="/logo.png"
      alt="Brocha"
      width={120}
      height={99}
      priority
    />
  );
}
