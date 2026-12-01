import Image from "next/image";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Image
      src={light ? "/zypl-logo-white.png" : "/zypl-logo-emerald.png"}
      alt="zypl.ai"
      width={600}
      height={233}
      priority
      className="h-7 w-auto sm:h-8"
    />
  );
}
