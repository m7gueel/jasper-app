"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import AddToCartButton from "@/components/AddToCartButton";
import PageBreadcrumb, { type BreadcrumbItem } from "@/components/PageBreadcrumb";
import { BorderBeam } from "@/components/ui/border-beam";
import { BlurReveal } from "@/components/ui/blur-reveal";
import { useCart } from "@/contexts/cart-context";
import {
  formatSubscriptionPrice,
  type SubscriptionDetail,
  type SubscriptionPlan,
} from "@/lib/subscriptions";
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
    <BlurReveal
      immediate
      delay={delay}
      duration={0.6}
      className={cn("block w-full min-w-0", className)}
    >
      {children}
    </BlurReveal>
  );
}

function ChevronIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      width={20}
      height={20}
      aria-hidden="true"
      className="shrink-0 text-white transition-transform duration-300 group-open:rotate-90"
    >
      <path d="M9.70498 6L8.29498 7.41L12.875 12L8.29498 16.59L9.70498 18L15.705 12L9.70498 6Z" />
    </svg>
  );
}

function PlanOptionRow({
  plan,
  selected,
  onSelect,
}: {
  plan: SubscriptionPlan;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "flex w-full items-center justify-between gap-3 rounded-xl border p-3 text-left transition-colors",
        selected
          ? "border-[#4d9fff] bg-[#4d9fff]/[0.08]"
          : "border-white/[0.08] bg-[#1a1a1a] hover:border-white/[0.14]"
      )}
    >
      <span className="min-w-0 flex-1 text-xs font-bold leading-snug text-white">{plan.name}</span>
      <span className="shrink-0 text-sm font-bold text-[#4d9fff]">
        {formatSubscriptionPrice(plan.price)}
      </span>
    </button>
  );
}

function PlanPicker({
  plans,
  selectedPlanId,
  onSelect,
}: {
  plans: SubscriptionPlan[];
  selectedPlanId: string;
  onSelect: (planId: string) => void;
}) {
  const selectedPlan = plans.find((plan) => plan.id === selectedPlanId) ?? plans[0];

  if (plans.length === 1) {
    return <PlanDetails plan={plans[0]} />;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2">
        {plans.map((plan) => (
          <PlanOptionRow
            key={plan.id}
            plan={plan}
            selected={plan.id === selectedPlanId}
            onSelect={() => onSelect(plan.id)}
          />
        ))}
      </div>
      <PlanDetails plan={selectedPlan} />
    </div>
  );
}

function PlanDetails({ plan }: { plan: SubscriptionPlan }) {
  return (
    <div className="rounded-xl border border-[#4d9fff] bg-[#4d9fff]/[0.08] p-4">
      <span className="block text-sm font-bold text-white">{plan.name}</span>
      <ul className="mt-3 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-white/55">
        {plan.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <span className="mt-4 block text-lg font-bold text-[#4d9fff]">
        {formatSubscriptionPrice(plan.price)}
        <span className="text-xs font-medium text-white/45">{plan.period}</span>
      </span>
    </div>
  );
}

function PlanPickerHeader({ subscription }: { subscription: SubscriptionDetail }) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-white/[0.07]">
        <Image
          src={subscription.cover}
          alt={subscription.name}
          fill
          sizes="40px"
          className="object-contain p-1"
        />
      </div>
      <span className="text-sm font-bold text-white">Escolha o plano:</span>
    </div>
  );
}

type Props = {
  subscription: SubscriptionDetail;
  breadcrumbItems?: BreadcrumbItem[];
};

export default function SubscriptionPageLayout({ subscription, breadcrumbItems }: Props) {
  const router = useRouter();
  const { addItem } = useCart();
  const defaultPlan =
    subscription.plans.find((plan) => plan.highlight) ?? subscription.plans[0];
  const [selectedPlanId, setSelectedPlanId] = useState(defaultPlan.id);

  const selectedPlan =
    subscription.plans.find((plan) => plan.id === selectedPlanId) ?? defaultPlan;

  const handleSubscribeNow = useCallback(() => {
    addItem({
      subscriptionSlug: subscription.slug,
      planId: selectedPlan.id,
      name: subscription.name,
      planName: selectedPlan.name,
      price: selectedPlan.price,
      cover: subscription.cover,
    });
    router.push("/cart");
  }, [addItem, router, selectedPlan, subscription]);

  return (
    <div key={subscription.slug} className="relative min-h-screen bg-[#141414] pb-28 lg:pb-16">
      <div className="relative mx-auto w-full max-w-[1280px] px-4 md:px-6">
        {breadcrumbItems && breadcrumbItems.length > 0 && (
          <RevealBlock delay={0}>
            <PageBreadcrumb transparent embedded items={breadcrumbItems} />
          </RevealBlock>
        )}

        <RevealBlock delay={0.08}>
          <div className="relative -mx-4 mb-5 w-[calc(100%+2rem)] overflow-hidden md:-mx-6 md:mb-6 md:w-[calc(100%+3rem)] lg:mx-0 lg:w-full lg:rounded-xl">
            <div className="relative aspect-[9/5] w-full lg:aspect-[16/7]">
              <Image
                src={subscription.banner}
                alt={`Banner ${subscription.name}`}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/15 to-transparent lg:via-[#141414]/20" />
              <div className="absolute inset-0 hidden bg-gradient-to-r from-[#141414]/80 via-transparent to-transparent lg:block" />
            </div>
          </div>
        </RevealBlock>

        <RevealBlock delay={0.16} className="lg:hidden">
          <section className="mb-6 w-full">
            <PlanPickerHeader subscription={subscription} />
            <div className="mt-4">
              <PlanPicker
                plans={subscription.plans}
                selectedPlanId={selectedPlanId}
                onSelect={setSelectedPlanId}
              />
            </div>
          </section>
        </RevealBlock>

        <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="flex min-w-0 flex-col gap-5 lg:gap-6">
            <RevealBlock delay={0.24}>
              <p className="w-full text-sm leading-relaxed text-white/70 md:text-[15px]">
                {subscription.description}
              </p>
            </RevealBlock>

            {subscription.previews.length > 0 && (
              <RevealBlock delay={0.32}>
                <div className="w-full overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  <div className="flex w-max gap-3">
                    {subscription.previews.map((preview, index) => (
                      <div
                        key={`${preview.alt}-${index}`}
                        className="relative h-[153px] w-[103px] shrink-0 overflow-hidden rounded-lg bg-white/[0.06]"
                      >
                        <Image
                          src={preview.src}
                          alt={preview.alt}
                          fill
                          sizes="103px"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </RevealBlock>
            )}

            <RevealBlock delay={0.4} className="hidden lg:block">
              <section className="w-full rounded-xl bg-[#232323] p-5 md:p-6">
                <details className="group w-full">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                    <h2 className="text-sm font-bold text-white md:text-base">Como utilizar</h2>
                    <ChevronIcon />
                  </summary>
                  <p className="mt-4 text-sm leading-relaxed text-white/65 md:text-[15px]">
                    {subscription.howToUse}
                  </p>
                </details>
              </section>
            </RevealBlock>
          </div>

          <RevealBlock delay={0.16} className="hidden lg:block">
            <aside className="sticky top-24 w-full self-start">
              <div className="relative w-full overflow-hidden rounded-xl border border-white/[0.06] bg-[#232323] p-5 md:p-6">
                <BorderBeam lightColor="#4d9fff" lightWidth={180} duration={14} borderWidth={1} />

                <PlanPickerHeader subscription={subscription} />

                <div className="mt-5">
                  <PlanPicker
                    plans={subscription.plans}
                    selectedPlanId={selectedPlanId}
                    onSelect={setSelectedPlanId}
                  />
                </div>

                <div className="relative mt-6 border-t border-white/[0.06] pt-5">
                  <div className="mb-5 flex items-end justify-between gap-4">
                    <div>
                      <span className="block text-2xl font-bold text-white">
                        {formatSubscriptionPrice(selectedPlan.price)}
                      </span>
                      <span className="text-xs text-white/45">Subtotal</span>
                    </div>
                    <AddToCartButton
                      subscriptionSlug={subscription.slug}
                      planId={selectedPlan.id}
                      name={subscription.name}
                      planName={selectedPlan.name}
                      price={selectedPlan.price}
                      cover={subscription.cover}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleSubscribeNow}
                    className="flex h-[52px] w-full cursor-pointer items-center justify-center rounded-xl border-none bg-[#4d9fff] text-[15px] font-bold text-black transition-colors hover:bg-[#6eb0ff]"
                  >
                    Assinar agora
                  </button>
                </div>
              </div>
            </aside>
          </RevealBlock>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.08] bg-[#141414]/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-[1280px] items-center gap-3">
          <div className="min-w-0 shrink-0">
            <span className="text-xs text-white/45">Subtotal</span>
            <span className="block text-lg font-bold leading-tight text-white">
              {formatSubscriptionPrice(selectedPlan.price)}
            </span>
          </div>

          <AddToCartButton
            subscriptionSlug={subscription.slug}
            planId={selectedPlan.id}
            name={subscription.name}
            planName={selectedPlan.name}
            price={selectedPlan.price}
            cover={subscription.cover}
          />

          <button
            type="button"
            onClick={handleSubscribeNow}
            className="flex h-11 min-w-0 flex-1 cursor-pointer items-center justify-center rounded-xl border-none bg-[#4d9fff] px-4 text-sm font-bold text-black transition-colors hover:bg-[#6eb0ff]"
          >
            Assinar agora
          </button>
        </div>
      </div>
    </div>
  );
}
