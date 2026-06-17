import Image from "next/image";
import { ThumbsUp } from "lucide-react";
import CastCarousel from "@/components/CastCarousel";
import PageBreadcrumb, { type BreadcrumbItem } from "@/components/PageBreadcrumb";
import TitleActions from "@/components/TitleActions";
import { JasperMarkIcon } from "@/components/icons/JasperMarkIcon";
import TitleRecommendations from "@/components/TitleRecommendations";
import TitleReviewForm from "@/components/TitleReviewForm";
import TitleTrailer from "@/components/TitleTrailer";
import { BlurReveal } from "@/components/ui/blur-reveal";
import { siteConfig } from "@/lib/site-config";
import type { TitleItem } from "@/lib/highlights";
import type { MediaDetail } from "@/lib/media-detail";
import { getMockReviews } from "@/lib/mock-reviews";
import { cn } from "@/lib/utils";

function RevealBlock({
  children,
  delay,
  className,
}: {
  children: React.ReactNode;
  delay: number;
  className?: string;
}) {
  return (
    <BlurReveal delay={delay} duration={0.6} className={cn("block", className)}>
      {children}
    </BlurReveal>
  );
}

function DetailCard({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "flex min-h-0 flex-col rounded-xl bg-[#232323] p-5 md:p-6",
        className
      )}
    >
      <h2 className="mb-4 shrink-0 text-sm font-bold text-white md:text-base">{title}</h2>
      <div className="min-h-0 flex-1">{children}</div>
    </section>
  );
}

function RatingBadge({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-black/20 px-4 py-3 backdrop-blur-sm">
      <svg viewBox="0 0 23 22" fill="none" width="20" height="20" aria-hidden="true">
        <path
          d="M11.75 1L14.84 7.26L21.75 8.27L16.75 13.14L17.93 20.02L11.75 16.77L5.57 20.02L6.75 13.14L1.75 8.27L8.66 7.26L11.75 1Z"
          stroke="#FFAC33"
          fill="#FFAC33"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="flex flex-col">
        <span className="text-[11px] font-medium uppercase tracking-wide text-white/45">
          {label}
        </span>
        <span className="text-lg font-bold leading-none text-[#FFAC33]">{value}</span>
      </div>
    </div>
  );
}

function ProviderTile({
  name,
  url,
  logo,
}: {
  name: string;
  url?: string;
  logo?: string;
}) {
  const content = (
    <div className="flex flex-col items-center gap-2 text-center">
      <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-lg bg-white/[0.06]">
        {logo ? (
          <Image src={logo} alt={name} fill sizes="56px" className="object-contain p-1.5" />
        ) : (
          <span className="text-lg font-bold text-[#4d9fff]">{name.slice(0, 1)}</span>
        )}
      </div>
      <span className="line-clamp-2 text-[11px] font-medium text-white/70">{name}</span>
    </div>
  );

  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="transition-opacity hover:opacity-80"
      >
        {content}
      </a>
    );
  }

  return content;
}

type Props = {
  media: MediaDetail;
  recommendations: TitleItem[];
  breadcrumbItems?: BreadcrumbItem[];
};

export default function TitleDetailView({
  media,
  recommendations,
  breadcrumbItems,
}: Props) {
  const reviews = getMockReviews(media.title, media.kind);
  const heroImage = media.backdrop ?? media.poster;

  return (
    <div className="relative min-h-screen bg-[#141414] pb-16">
      {/* Hero blur */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] overflow-hidden md:h-[480px]">
        {heroImage && (
          <Image
            src={heroImage}
            alt=""
            fill
            priority
            sizes="100vw"
            className="scale-105 object-cover opacity-35 blur-2xl"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#141414]/20 via-[#141414]/70 to-[#141414]" />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-4 md:px-6">
        {breadcrumbItems && breadcrumbItems.length > 0 && (
          <RevealBlock delay={0}>
            <PageBreadcrumb transparent embedded items={breadcrumbItems} />
          </RevealBlock>
        )}

        {/* Header */}
        <RevealBlock delay={0.08}>
          <header className="mb-8 flex flex-col gap-8 pt-2 lg:flex-row lg:items-start lg:gap-10 md:pt-4">
            <div className="relative mx-auto h-[260px] w-[184px] shrink-0 overflow-hidden rounded-md shadow-[0_16px_48px_rgba(0,0,0,0.55)] lg:mx-0">
              <Image
                src={media.poster}
                alt={`Cartaz ${media.title}`}
                fill
                priority
                sizes="184px"
                className="object-cover"
              />
            </div>

            <div className="min-w-0 flex-1 space-y-5 text-center lg:text-left">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                <div className="min-w-0">
                  <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-[2.75rem] lg:leading-tight">
                    {media.title}
                  </h1>
                  {media.genres.length > 0 && (
                    <p className="mt-2 text-sm text-white/55">{media.genres.join(", ")}</p>
                  )}
                  {media.runtime && media.runtime !== "—" && (
                    <p className="mt-1 text-sm text-white/45">
                      <span className="text-white/55">Duração:</span> {media.runtime}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 justify-center sm:justify-end">
                  <RatingBadge label={siteConfig.name} value={media.rating} />
                </div>
              </div>

              <TitleActions />
            </div>
          </header>
        </RevealBlock>

        {/* Sinopse, Como assistir, Elenco, Trailer */}
        <div className="mb-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
          {(
            [
              {
                key: "sinopse",
                delay: 0.24,
                card: (
                  <DetailCard title="Sinopse" className="min-h-[226px] lg:max-h-[344px]">
                    <p className="max-h-[260px] overflow-y-auto pr-1 text-sm leading-relaxed text-white/65 md:text-[15px] [scrollbar-width:thin]">
                      {media.summary}
                    </p>
                  </DetailCard>
                ),
              },
              {
                key: "providers",
                delay: 0.32,
                card: (
                  <DetailCard title="Como assistir" className="min-h-[226px]">
                    {media.providers.length > 0 ? (
                      <div className="grid max-h-[220px] grid-cols-3 gap-x-3 gap-y-4 overflow-y-auto pr-1 [scrollbar-width:thin]">
                        {media.providers.map((provider) => (
                          <ProviderTile
                            key={`${provider.name}-${provider.url ?? "no-url"}`}
                            name={provider.name}
                            url={provider.url}
                            logo={provider.logo}
                          />
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-white/45">Disponibilidade não informada.</p>
                    )}
                  </DetailCard>
                ),
              },
              {
                key: "cast",
                delay: 0.4,
                card: (
                  <DetailCard title="Elenco e equipe" className="min-h-[226px]">
                    <CastCarousel cast={media.cast} />
                  </DetailCard>
                ),
              },
              {
                key: "trailer",
                delay: 0.48,
                card: (
                  <DetailCard title="Trailer" className="min-h-[226px]">
                    <TitleTrailer
                      title={media.title}
                      youtubeId={media.youtubeId}
                      backdrop={media.backdrop}
                      trailerQuery={media.trailerQuery}
                    />
                  </DetailCard>
                ),
              },
            ] as const
          ).map(({ key, delay, card }) => (
            <RevealBlock key={key} delay={delay} className="min-w-0">
              {card}
            </RevealBlock>
          ))}
        </div>

        {/* Críticas */}
        <RevealBlock delay={0.56} className="mb-5">
          <DetailCard title="Críticas da comunidade">
            <div className="max-h-[870px] space-y-0 overflow-y-auto pr-1 [scrollbar-width:thin]">
              {reviews.map((review, index) => (
                <article key={review.id}>
                  {index > 0 && <div className="my-8 h-px bg-white/[0.06]" />}
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#4d9fff]/15 text-sm font-bold text-[#4d9fff]">
                      {review.initials}
                    </div>
                    <span className="text-sm font-semibold text-white">{review.author}</span>
                    <span className="text-xs text-white/40">{review.date}</span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-white/70">{review.body}</p>
                  <div className="mt-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <JasperMarkIcon size={16} className="text-[#FFAC33]" />
                      <span className="text-sm font-medium text-white/80">{review.rating}</span>
                    </div>
                    <button
                      type="button"
                      className="flex items-center gap-2 rounded-lg px-2 py-1 text-sm text-white/60 transition-colors hover:bg-white/[0.04] hover:text-white"
                    >
                      <ThumbsUp className="h-4 w-4" />
                      <span>{review.likes}</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </DetailCard>
        </RevealBlock>

        <RevealBlock delay={0.64} className="mb-5">
          <TitleReviewForm />
        </RevealBlock>

        <RevealBlock delay={0.72}>
          <TitleRecommendations items={recommendations} />
        </RevealBlock>
      </div>
    </div>
  );
}
