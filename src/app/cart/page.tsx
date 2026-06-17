import CartPageView from "@/components/CartPageView";
import { sitePageTitle } from "@/lib/site-config";

export const metadata = {
  title: sitePageTitle("Minha Sacola"),
  description: "Revise os itens da sua sacola e continue para o pagamento.",
};

export default function CartPage() {
  return <CartPageView />;
}
