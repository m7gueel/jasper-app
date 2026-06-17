import PaymentPageView from "@/components/PaymentPageView";
import { sitePageTitle } from "@/lib/site-config";

export const metadata = {
  title: sitePageTitle("Forma de pagamento"),
  description: "Escolha como deseja pagar sua compra.",
};

export default function PaymentPage() {
  return <PaymentPageView />;
}
