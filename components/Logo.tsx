import Image from "next/image";

export default function Logo() {
  return (
    <Image
      src="/logo-mark.png"
      alt="InferReach"
      width={40}
      height={40}
      className="h-8 w-auto object-contain"
      priority
    />
  );
}