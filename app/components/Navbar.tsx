import Image from "next/image";
import Link from "next/link";
import Logo from "@/public/logo.png";
import Title from "@/public/title.png";
import { buttonVariants } from "@/components/ui/button";
import { ShimmerButton } from "@/components/magicui/shimmer-button";

export function Navbar() {
  return (
    <div className="flex justify-between items-center py-5 px-2">
      <div className="h-14 flex items-center px-4 lg:h-[60px] lg:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Image
            alt="Logo"
            fetchPriority={undefined}
            loading="lazy"
            src={Logo}
            className="size-9"
          />
          <Image
            alt="Title"
            fetchPriority={undefined}
            loading="lazy"
            src={Title}
            className="w-52"
          />
        </Link>
      </div>
      <Link href={"/login"}>
        <ShimmerButton borderRadius="10px">Get Started</ShimmerButton>
      </Link>
    </div>
  );
}
