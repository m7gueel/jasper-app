import NewCreditCardPageView from "@/components/NewCreditCardPageView";
import { sitePageTitle } from "@/lib/site-config";

export const metadata = {
  title: sitePageTitle("Novo cartão de crédito"),
  description: "Cadastre um novo cartão de crédito para finalizar sua compra.",
};

export default function NewCreditCardPage() {
  return <NewCreditCardPageView />;
}
