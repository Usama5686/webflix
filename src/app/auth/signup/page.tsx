// src/app/signup/page.tsx

import { useId } from "react";
import { movieAPI } from "../../../../lib/tmdb";
import PosterRow from "../../../../components/PosterRow";
import ReasonContainer from "../../../../components/ReasonContainer";
import AccordionContainer from "../../../../components/AccordionContainer";
import SignupForm from "./component/SignupForm";
import { getUserServer } from "../../../../utils/getUserServer";
import { redirect } from "next/navigation";
import { accordionSections, reasonsObject } from "./constants";
import Image from "next/image";

export default async function SignupPage() {
  const trending = await movieAPI.trending();

  const { user } = await getUserServer();

  if (user) {
    redirect("/");
  }

  return (
    <div className="mx-auto max-w-[1920px] pb-40">
      <HeroMain />
      <div className="-mt-10">
        <ShadowArea />
      </div>
      <section className="mx-auto max-w-[1220px] px-6 lg:px-14">
        <div className="relative z-10 -mt-30">
          <PosterRow title="Trending Now" movies={trending.results} />
        </div>
        {/* More Reasons to Join */}
        <div className="-mt-30 sm:-mt-10 md:-mt-2 lg:-mt-0 lg:mt-10">
          <h2 className="WebFlix-heading">More Reasons to Join</h2>
          <div className="mb-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {reasonsObject.map((reason) => (
              <ReasonContainer
                key={reason.id}
                icon={reason.icon}
                title={reason.title}
                details={reason.details}
              />
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div>
          <h2 className="WebFlix-heading mt-15">Frequently Asked Questions</h2>
          <AccordionContainer sections={accordionSections} />
        </div>
        {/* contact */}
        <div className="mt-12 mb-20 space-y-5">
          <p className="text-left text-white md:text-center lg:text-xl">
            Ready to watch? Enter your email to create or restart your
            membership.
          </p>

          <SignupForm top={false} />
        </div>

        {/* Footer */}
        {/* <Footer /> */}
      </section>
    </div>
  );
}
export function HeroMain() {
  return (
    <section className="relative flex h-[65vh] max-h-[900px] items-center justify-center text-center lg:h-[90vh] xl:h-[100vh]">
      <div className="absolute top-1/2 left-1/2 w-[80%] -translate-x-1/2 -translate-y-1/2 sm:w-[432px] lg:w-[508px] xl:w-[664px]">
        <p className="mb-4 text-3xl font-bold text-white md:text-5xl">
          Unlimited movies, TV shows, and more.
        </p>
        <p className="mb-6 text-base text-white lg:text-xl">
          Watch anywhere. Cancel anytime.
        </p>
        <p className="mb-4 text-base text-white lg:mb-8 lg:text-xl">
          Ready to watch? Enter your email to create or restart your membership.
        </p>
        <SignupForm top />
      </div>

      <Image
        src="/WebFlix-background.jpg"
        alt="WebFlix hero"
        fill
        priority
        className="-z-10 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-black/50" />
    </section>
  );
}

export function ShadowArea() {
  const idSuffix = useId();
  const borderGradientId = `bow-border-gradient-${idSuffix}`;
  const fillGradientId = `bow-fill-gradient-${idSuffix}`;
  const clipPathId = `outward-bow-clip-${idSuffix}`;
  return (
    <div className={`relative h-40 w-full ${"className"}`}>
      <svg
        className="absolute inset-0 z-0 h-full w-full"
        viewBox="0 0 1 1"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ overflow: "visible" }}
      >
        <defs>
          <linearGradient
            id={borderGradientId}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#570101" />
            <stop offset="25%" stopColor="#b80f4f" />
            <stop offset="50%" stopColor="#ff0000" />
            <stop offset="75%" stopColor="#b80f4f" />
            <stop offset="100%" stopColor="#570101" />
          </linearGradient>

          <linearGradient id={fillGradientId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0c2447" />
            <stop offset="20%" stopColor="#03132b" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>

          <clipPath id={clipPathId} clipPathUnits="objectBoundingBox">
            <path d="M 0 0.15 Q 0.5 -0.15, 1 0.15 L 1 1 L 0 1 Z" />
          </clipPath>
        </defs>

        {/* 1. Black solid fill path (bottom layer) */}
        <path
          d="M 0 0.15 Q 0.5 -0.15, 1 0.15 L 1 1 L 0 1 Z"
          fill="#000000" // Solid black background
          clipPath={`url(#${clipPathId})`}
        />

        {/* 2. Gradient fill path (middle layer) */}
        <path
          d="M 0 0.15 Q 0.5 -0.15, 1 0.15 L 1 1 L 0 1 Z"
          fill={`url(#${fillGradientId})`}
          clipPath={`url(#${clipPathId})`}
        />

        {/* 3. Stroke path (top layer) */}
        <path
          d="M 0 0.15 Q 0.5 -0.15, 1 0.15"
          fill="none"
          stroke={`url(#${borderGradientId})`}
          strokeWidth="0.02"
          strokeLinejoin="round"
        />
      </svg>

      {/* Content for the box, positioned over the SVG layers */}
      <div className="relative z-10 p-6 text-center text-white">
        {/* <h2 className="text-xl font-bold">Gradient Fill and Border</h2>
        <p>This box has a gradient fill.</p> */}
      </div>
    </div>
  );
}
