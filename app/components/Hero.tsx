import { ShimmerButton } from "@/components/magicui/shimmer-button";
import Image from "next/image";
import Link from "next/link";
import HeroImage from "@/public/hero.png";
import { SparklesText } from "@/components/magicui/sparkles-text";
import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text";
import { Ripple } from "@/components/magicui/ripple";

export function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center py-12 lg:py-20 text-center">
      <span className="text-sm text-primary font-medium tracking-tight bg-primary/10 px-4 py-2 rounded-full">
        <AnimatedShinyText className="inline-flex items-center justify-center px-4 py-1 transition ease-out hover:text-neutral-600 hover:duration-300 hover:dark:text-neutral-400">
          <span>✨ Introducing InvoiceMaster</span>
        </AnimatedShinyText>
      </span>
      <h1 className="mt-8 text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tight ">
        Invoicing made{" "}
        <SparklesText
          sparklesCount={10}
          colors={{ first: "#78C841", second: "#4ED7F1" }}
        >
          <span className="block text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold -mt-3 pb-3 bg-gradient-to-l from-sky-500 via-teal-500 to-green-500 text-transparent bg-clip-text">
            super easy!
          </span>
        </SparklesText>
      </h1>
      <p className="max-w-xl mx-auto mt-4 lg:text-lg text-muted-foreground">
        Creating Invoices can be a pain! We at InvoiceMaster make it super easy
        for you to get paid in time
      </p>
      <div className="mt-7 mb-12">
        <Link href={"/dashboard"}>
          <ShimmerButton borderRadius="10px">
            Get Unlimited Access
          </ShimmerButton>
        </Link>
      </div>
      <div className="relative items-center overflow-visible w-full py-12 mx-auto mt-12">
        <Ripple className="absolute inset-0 -mt-36 z-1" mainCircleSize={300} />
        <Image
          src={HeroImage}
          alt="HeroImage"
          className="relative z-2 object-cover border rounded-lg lg:rounded-2xl shadow-2xl"
        />
      </div>
    </section>
  );
}
