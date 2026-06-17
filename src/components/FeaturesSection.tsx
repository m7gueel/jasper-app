"use client";

import { BlurReveal } from "@/components/ui/blur-reveal";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";

function getFeatures() {
  const name = siteConfig.name;
  return [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 131 131" fill="none" width={24} height={24} className="text-[#4d9fff]">
        <path d="M60.0417 21.8333H70.9583M65.5 92.7917V92.8463M32.75 27.2917C32.75 24.3964 33.9001 21.6197 35.9474 19.5724C37.9947 17.5251 40.7714 16.375 43.6667 16.375H87.3333C90.2286 16.375 93.0053 17.5251 95.0526 19.5724C97.0999 21.6197 98.25 24.3964 98.25 27.2917V103.708C98.25 106.604 97.0999 109.38 95.0526 111.428C93.0053 113.475 90.2286 114.625 87.3333 114.625H43.6667C40.7714 114.625 37.9947 113.475 35.9474 111.428C33.9001 109.38 32.75 106.604 32.75 103.708V27.2917Z" stroke="currentColor" strokeWidth="10.9167" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Carteira do entretenimento",
    desc: `Acompanhe gastos e consumos das suas assinaturas com a Carteira Inteligente do ${name}.`,
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 132 131" fill="none" width={24} height={24} className="text-[#4d9fff]">
        <path d="M36.4382 40.9375C36.4382 42.3851 37.0132 43.7735 38.0369 44.7971C39.0605 45.8208 40.4488 46.3958 41.8965 46.3958C43.3441 46.3958 44.7325 45.8208 45.7561 44.7971C46.7797 43.7735 47.3548 42.3851 47.3548 40.9375C47.3548 39.4899 46.7797 38.1015 45.7561 37.0779C44.7325 36.0542 43.3441 35.4792 41.8965 35.4792C40.4488 35.4792 39.0605 36.0542 38.0369 37.0779C37.0132 38.1015 36.4382 39.4899 36.4382 40.9375Z" stroke="currentColor" strokeWidth="10.9167" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M17.334 32.75V60.9805C17.3346 63.8755 18.4852 66.6518 20.5326 68.6986L62.6163 110.782C65.0832 113.249 68.4288 114.635 71.9173 114.635C75.4058 114.635 78.7514 113.249 81.2183 110.782L111.741 80.2593C114.208 77.7924 115.594 74.4468 115.594 70.9583C115.594 67.4699 114.208 64.1242 111.741 61.6573L69.6576 19.5736C67.6108 17.5262 64.8345 16.3756 61.9395 16.375H33.709C29.3661 16.375 25.201 18.1002 22.1301 21.1711C19.0592 24.242 17.334 28.4071 17.334 32.75Z" stroke="currentColor" strokeWidth="10.9167" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Ofertas exclusivas",
    desc: `Planos e gift cards com preços que só quem é ${name} encontra.`,
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 131 131" fill="none" width={24} height={24} className="text-[#4d9fff]">
        <path d="M43.6673 21.833V109.166M87.334 21.833V109.166M21.834 43.6663H43.6673M21.834 87.333H43.6673M21.834 65.4997H109.167M87.334 43.6663H109.167M87.334 87.333H109.167M21.834 32.7497C21.834 29.8544 22.9841 27.0777 25.0314 25.0304C27.0787 22.9832 29.8554 21.833 32.7507 21.833H98.2507C101.146 21.833 103.923 22.9832 105.97 25.0304C108.017 27.0777 109.167 29.8544 109.167 32.7497V98.2497C109.167 101.145 108.017 103.922 105.97 105.969C103.923 108.016 101.146 109.166 98.2507 109.166H32.7507C29.8554 109.166 27.0787 108.016 25.0314 105.969C22.9841 103.922 21.834 101.145 21.834 98.2497V32.7497Z" stroke="currentColor" strokeWidth="10.9167" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Dicas e críticas",
    desc: "Encontre o que assistir com recomendações e críticas na medida.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" width={24} height={24} className="text-[#4d9fff]">
        <path d="M15.0007 7.08333H14.1673V5.41667C14.1673 3.11667 12.3007 1.25 10.0007 1.25C7.70065 1.25 5.83398 3.11667 5.83398 5.41667V7.08333H5.00065C4.08398 7.08333 3.33398 7.83333 3.33398 8.75V17.0833C3.33398 18 4.08398 18.75 5.00065 18.75H15.0007C15.9173 18.75 16.6673 18 16.6673 17.0833V8.75C16.6673 7.83333 15.9173 7.08333 15.0007 7.08333ZM7.50065 5.41667C7.50065 4.03333 8.61732 2.91667 10.0007 2.91667C11.384 2.91667 12.5007 4.03333 12.5007 5.41667V7.08333H7.50065V5.41667ZM15.0007 17.0833H5.00065V8.75H15.0007V17.0833ZM10.0007 14.5833C10.9173 14.5833 11.6673 13.8333 11.6673 12.9167C11.6673 12 10.9173 11.25 10.0007 11.25C9.08398 11.25 8.33398 12 8.33398 12.9167C8.33398 13.8333 9.08398 14.5833 10.0007 14.5833Z" fill="currentColor" />
      </svg>
    ),
    title: "Seguro e simples",
    desc: "Compra rápida, segura e sem complicações, do jeito que você merece.",
  },
  ];
}

function FeatureCardMobile({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div
      className={cn(
        "group relative flex h-full w-[260px] max-w-[260px] shrink-0 flex-none flex-col overflow-hidden rounded-lg",
        "border border-white/[0.06]",
        "bg-[rgba(25,25,25,0.84)] backdrop-blur-[42px]",
        "transition-all duration-300 ease-out",
        "hover:-translate-y-1 hover:border-white/10 hover:bg-[rgba(32,32,32,0.92)]",
        "hover:shadow-[0_12px_40px_rgba(0,0,0,0.35)]",
        "active:-translate-y-1 active:border-white/10 active:bg-[rgba(32,32,32,0.92)]"
      )}
    >
      <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[#4d9fff]/15 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100 group-active:opacity-100" />

      <div className="flex w-full flex-col items-center gap-3 px-4 py-6 text-center">
        <div className="relative flex shrink-0 items-center justify-center text-[#4d9fff]">{icon}</div>
        <h6 className="m-0 w-full text-[15px] font-semibold leading-snug text-white">{title}</h6>
        <span className="m-0 w-full text-[13px] leading-relaxed text-white/65">{desc}</span>
      </div>
    </div>
  );
}

function FeatureCardContent({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col gap-3 overflow-hidden rounded-lg p-5",
        "border border-white/[0.06]",
        "bg-[rgba(25,25,25,0.84)] backdrop-blur-[42px]",
        "transition-all duration-300 ease-out",
        "hover:-translate-y-1 hover:border-white/10 hover:bg-[rgba(32,32,32,0.92)]",
        "hover:shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
      )}
    >
      <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[#4d9fff]/15 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.06]">
        {icon}
      </div>

      <div className="relative flex flex-col gap-1.5">
        <h6 className="m-0 text-[15px] font-semibold leading-snug text-white">{title}</h6>
        <p className="m-0 text-[13px] leading-relaxed text-white/65">{desc}</p>
      </div>
    </article>
  );
}

function FeatureCard({
  icon,
  title,
  desc,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  delay: number;
}) {
  return (
    <BlurReveal delay={delay} duration={0.6} className="block h-full w-full">
      <FeatureCardContent icon={icon} title={title} desc={desc} />
    </BlurReveal>
  );
}

function FeaturesMobileCarousel() {
  const features = getFeatures();
  return (
    <div className="md:hidden">
      <div className="flex items-stretch snap-x snap-mandatory scroll-smooth gap-3 overflow-x-auto overflow-y-hidden [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {features.map((feature, i) => (
          <div key={feature.title} className="snap-start shrink-0">
            <BlurReveal delay={i * 0.08} duration={0.6} className="block h-full">
              <FeatureCardMobile icon={feature.icon} title={feature.title} desc={feature.desc} />
            </BlurReveal>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function FeaturesSection() {
  const features = getFeatures();

  return (
    <>
      <FeaturesMobileCarousel />

      <div className="hidden gap-4 md:grid md:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, i) => (
          <FeatureCard key={feature.title} {...feature} delay={i * 0.08} />
        ))}
      </div>
    </>
  );
}
