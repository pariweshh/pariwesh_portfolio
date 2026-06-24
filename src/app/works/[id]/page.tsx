import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { works } from "@/data/works";
import { TransitionLink } from "@/components/PageTransition";
import WorkDetailClient from "./WorkDetailClient";

export async function generateStaticParams() {
  return works.map((w) => ({
    id: w.id,
  }));
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  const work = works.find((w) => w.id === id);

  if (!work) {
    notFound();
  }

  return (
    <main className="bg-[#f7f1ed] min-h-screen w-full relative">
      {/* Desktop Vertical Borders */}
      <div className="hidden md:block fixed left-[5%] top-0 bottom-0 w-px bg-[#ACACAC] z-50 pointer-events-none" />
      <div className="hidden md:block fixed right-[5%] top-0 bottom-0 w-px bg-[#ACACAC] z-50 pointer-events-none" />

      {/* Mobile Vertical Borders */}
      <div className="md:hidden absolute top-0 bottom-0 left-[16px] w-px bg-[#ACACAC] pointer-events-none" />
      <div className="md:hidden absolute top-0 bottom-0 right-[16px] w-px bg-[#ACACAC] pointer-events-none" />

      <div className="mx-auto px-[32px] md:px-[calc(5%+24px)] lg:px-[calc(5%+32px)]" style={{ maxWidth: 1585 }}>
        {/* Top Navigation */}
        <div className="flex items-center gap-2 pt-8 pb-6 md:pb-10">
          <TransitionLink
            href="/#works"
            className="flex items-center gap-2 text-[#242424] md:hover:opacity-70 transition-opacity"
            style={{ fontFamily: "var(--font-aeonik), sans-serif", fontSize: 16, letterSpacing: "-2%" }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#242424" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6" />
            </svg>
            <span>
              Projects / <strong>{work.title}</strong>
            </span>
          </TransitionLink>
        </div>

        {/* Header Metadata */}
        <div className="flex flex-col gap-6 pb-10 md:flex-row md:items-center md:justify-between md:gap-8 md:pb-16">
          <div className="flex items-center gap-4 md:gap-6">
            <Image
              src={work.logoColorSrc}
              alt={work.title}
              width={209}
              height={37}
              className="h-[36px] md:h-[56px] w-auto object-contain"
              priority
            />
          </div>
          <div className="flex flex-col gap-2 md:items-end">
            <span
              className="text-[#242424] uppercase text-[14px] md:text-[18px] md:text-right leading-none"
              style={{ fontFamily: "var(--font-trobika), sans-serif", letterSpacing: "-0.03em" }}
            >
              {work.type}
            </span>
            <span
              className="text-[#636363] text-[12px] md:text-[18px] md:text-right leading-none"
              style={{ fontFamily: "var(--font-aeonik), sans-serif" }}
            >
              {work.year}
            </span>
          </div>
        </div>

        {/* Large Summary Text */}
        <div className="pb-10 md:pb-16" style={{ maxWidth: 1585 }}>
          <p
            className="text-[#242424] text-[16px] md:text-[clamp(14px,2.2vw,24px)]"
            style={{ fontFamily: "var(--font-aeonik), sans-serif", lineHeight: 1.4 }}
          >
            <strong>{work.title} </strong> is {work.description.substring(work.description.indexOf(" is ") + 4)}
          </p>
        </div>

        {/* Services List */}
        <div className="flex flex-col gap-4 pb-10 md:pb-16">
          <h3 className="text-[#242424] text-[18px] md:text-[24px] leading-none" style={{ fontFamily: "var(--font-aeonik), sans-serif", fontWeight: 700 }}>
            Services:
          </h3>
          <div className="flex flex-wrap gap-2 md:gap-4">
            {work.services.map((service) => (
              <span
                key={service}
                className="border border-[#c6c6c6] text-[#242424] rounded-full text-[12px] md:text-[16px] px-[16px] py-[12px] leading-none"
                style={{ fontFamily: "var(--font-aeonik), sans-serif" }}
              >
                {service}
              </span>
            ))}
          </div>
        </div>

        {/* Mobile Banner (Shown on mobile, hidden on desktop) */}
        <div className="md:hidden w-full rounded-[8px] overflow-hidden border border-[#acacac] aspect-[779/495] mb-10">
          <Image
            src={work.bannerSrc}
            alt={`${work.title} app mockup`}
            width={1585}
            height={892}
            priority
            className="w-full h-full object-cover"
            quality={80}
            unoptimized
          />
        </div>

        {/* Challenge & Role Columns */}
        <div className="flex flex-col pb-10 gap-10 md:flex-row md:justify-between md:pb-16 md:gap-20">
          <div className="flex-1">
            <div style={{ maxWidth: 500 }}>
              <h3 className="text-[#242424] pb-5 text-[18px] md:text-[24px] leading-none" style={{ fontFamily: "var(--font-aeonik), sans-serif", fontWeight: 700 }}>
                Challenge:
              </h3>
              <p
                className="text-[#242424] text-[16px] md:text-[clamp(14px,1.6vw,16px)]"
                style={{ fontFamily: "var(--font-aeonik), sans-serif", lineHeight: 1.5 }}
              >
                {work.challenge}
              </p>
            </div>
          </div>
          <div className="flex-1">
            <div style={{ maxWidth: 500 }}>
              <h3 className="text-[#242424] pb-5 text-[18px] md:text-[24px] leading-none" style={{ fontFamily: "var(--font-aeonik), sans-serif", fontWeight: 700 }}>
                Role:
              </h3>
              <p
                className="text-[#242424] text-[16px] md:text-[clamp(14px,1.6vw,16px)]"
                style={{ fontFamily: "var(--font-aeonik), sans-serif", lineHeight: 1.5 }}
              >
                {work.role}
              </p>
            </div>
          </div>
        </div>

        {/* Image Grid Gallery */}
        <div className="flex flex-col gap-6 pb-20">
          {/* Large Desktop Banner */}
          <div className="hidden md:block w-full rounded-[20px] overflow-hidden border border-[#acacac] aspect-[1585/892]">
            <Image
              src={work.bannerSrc}
              alt={`${work.title} app mockup`}
              width={1585}
              height={892}
              priority
              className="w-full h-full object-cover"
              quality={80}
              unoptimized
            />
          </div>

          {/* Pair mockup columns */}
          {Array.from({ length: Math.ceil(work.images.length / 2) }).map((_, rowIndex) => {
            const img1 = work.images[rowIndex * 2];
            const img2 = work.images[rowIndex * 2 + 1];

            return (
              <div key={rowIndex} className="flex flex-col md:flex-row gap-6">
                {img1 && (
                  <div className="flex-1 rounded-[8px] md:rounded-[20px] overflow-hidden border border-[#acacac]" style={{ aspectRatio: "779/495" }}>
                    <Image
                      src={img1}
                      alt={`${work.title} mockup graphic ${rowIndex * 2 + 1}`}
                      width={779}
                      height={495}
                      loading="lazy"
                      className="w-full h-full object-cover"
                      quality={80}
                      unoptimized
                    />
                  </div>
                )}
                {img2 && (
                  <div className="flex-1 rounded-[8px] md:rounded-[20px] overflow-hidden border border-[#acacac]" style={{ aspectRatio: "779/495" }}>
                    <Image
                      src={img2}
                      alt={`${work.title} mockup graphic ${rowIndex * 2 + 2}`}
                      width={779}
                      height={495}
                      loading="lazy"
                      className="w-full h-full object-cover"
                      quality={80}
                      unoptimized
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Interactive Navigation */}
        <WorkDetailClient />
      </div>
    </main>
  );
}
