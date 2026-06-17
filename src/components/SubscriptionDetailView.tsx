import PageBreadcrumb, { type BreadcrumbItem } from "@/components/PageBreadcrumb";
import SubscriptionPageLayout from "@/components/SubscriptionPageLayout";
import type { SubscriptionDetail } from "@/lib/subscriptions";

type Props = {
  subscription: SubscriptionDetail;
  breadcrumbItems?: BreadcrumbItem[];
};

export default function SubscriptionDetailView({ subscription, breadcrumbItems }: Props) {
  return <SubscriptionPageLayout subscription={subscription} breadcrumbItems={breadcrumbItems} />;
}
