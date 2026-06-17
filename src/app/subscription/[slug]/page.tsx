import { notFound } from "next/navigation";
import SubscriptionDetailView from "@/components/SubscriptionDetailView";
import { getSubscriptionBySlug } from "@/lib/subscriptions";
import { sitePageTitle } from "@/lib/site-config";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function SubscriptionPage({ params }: PageProps) {
  const { slug } = await params;
  const subscription = getSubscriptionBySlug(slug);

  if (!subscription) notFound();

  return (
    <SubscriptionDetailView
      subscription={subscription}
      breadcrumbItems={[
        { label: "Página Inicial", href: "/" },
        { label: subscription.name },
      ]}
    />
  );
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const subscription = getSubscriptionBySlug(slug);

  if (!subscription) return { title: sitePageTitle("Assinatura não encontrada") };

  return {
    title: sitePageTitle(subscription.name),
    description: subscription.description.slice(0, 160),
  };
}
