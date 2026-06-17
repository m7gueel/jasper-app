import CompleteRegistrationView from "@/components/CompleteRegistrationView";
import { sitePageTitle } from "@/lib/site-config";

export const metadata = {
  title: sitePageTitle("Complete seu cadastro"),
  description: "Preencha seus dados para continuar com o pagamento.",
};

export default function CompleteRegistrationPage() {
  return <CompleteRegistrationView />;
}
