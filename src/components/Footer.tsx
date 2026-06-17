import Link from "next/link";
import SiteLogo from "@/components/SiteLogo";
import { siteConfig } from "@/lib/site-config";

const footerLinkClass =
  "text-sm text-white/70 no-underline transition-colors hover:text-white";

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <h4 className="text-sm font-bold text-white">{title}</h4>
      {children}
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={footerLinkClass}>
      {children}
    </Link>
  );
}

function InstagramIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={24} height={24} className="text-[#4d9fff]">
      <path
        fill="currentColor"
        d="M17.34,5.46h0a1.2,1.2,0,1,0,1.2,1.2A1.2,1.2,0,0,0,17.34,5.46Zm4.6,2.42a7.59,7.59,0,0,0-.46-2.43,4.94,4.94,0,0,0-1.16-1.77,4.7,4.7,0,0,0-1.77-1.15,7.3,7.3,0,0,0-2.43-.47C15.06,2,14.72,2,12,2s-3.06,0-4.12.06a7.3,7.3,0,0,0-2.43.47A4.78,4.78,0,0,0,3.68,3.68,4.7,4.7,0,0,0,2.53,5.45a7.3,7.3,0,0,0-.47,2.43C2,8.94,2,9.28,2,12s0,3.06.06,4.12a7.3,7.3,0,0,0,.47,2.43,4.7,4.7,0,0,0,1.15,1.77,4.78,4.78,0,0,0,1.77,1.15,7.3,7.3,0,0,0,2.43.47C8.94,22,9.28,22,12,22s3.06,0,4.12-.06a7.3,7.3,0,0,0,2.43-.47,4.7,4.7,0,0,0,1.77-1.15,4.85,4.85,0,0,0,1.16-1.77,7.59,7.59,0,0,0,.46-2.43c0-1.06.06-1.4.06-4.12S22,8.94,21.94,7.88ZM20.14,16a5.61,5.61,0,0,1-.34,1.86,3.06,3.06,0,0,1-.75,1.15,3.19,3.19,0,0,1-1.15.75,5.61,5.61,0,0,1-1.86.34c-1,.05-1.37.06-4,.06s-3,0-4-.06A5.73,5.73,0,0,1,6.1,19.8,3.27,3.27,0,0,1,5,19.05a3,3,0,0,1-.74-1.15A5.54,5.54,0,0,1,3.86,16c0-1-.06-1.37-.06-4s0-3,.06-4A5.54,5.54,0,0,1,4.21,6.1,3,3,0,0,1,5,5,3.14,3.14,0,0,1,6.1,4.2,5.73,5.73,0,0,1,8,3.86c1,0,1.37-.06,4-.06s3,0,4,.06a5.61,5.61,0,0,1,1.86.34A3.06,3.06,0,0,1,19.05,5,3.06,3.06,0,0,1,19.8,6.1,5.61,5.61,0,0,1,20.14,8c.05,1,.06,1.37.06,4S20.19,15,20.14,16ZM12,6.87A5.13,5.13,0,1,0,17.14,12,5.12,5.12,0,0,0,12,6.87Zm0,8.46A3.33,3.33,0,1,1,15.33,12,3.33,3.33,0,0,1,12,15.33Z"
      />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 25 26" width={24} height={24}>
      <rect x="0.03" y="0.83" width="24.9" height="24.9" rx="4.98" fill="#4d9fff" />
      <path
        fill="#111111"
        d="M18.7 2.9H15.59c-1.38 0-2.69.55-3.67 1.53A5.18 5.18 0 0 0 10.4 8.09v3.11H7.29v4.15h3.11v8.3h4.15v-8.3h3.11l1.04-4.15h-4.15V8.09c0-.28.11-.55.3-.74.2-.2.47-.3.75-.3H18.7V2.9Z"
      />
    </svg>
  );
}

function XIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 26 26" width={24} height={24} className="text-[#4d9fff]">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.42"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.62 21.93 12.05 14.51m2.7-2.7 7.43-7.43M4.62 4.39 17.49 21.93h4.68L9.3 4.39H4.62Z"
      />
    </svg>
  );
}

function SpotifyIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 496 512" width={24} height={24} className="text-[#4d9fff]">
      <path
        fill="currentColor"
        d="M248 8C111.1 8 0 119.1 0 256s111.1 248 248 248 248-111.1 248-248S384.9 8 248 8zm100.7 364.9c-4.2 0-6.8-1.3-10.7-3.6-62.4-37.6-135-39.2-206.7-24.5-3.9 1-9 2.6-11.9 2.6-9.7 0-15.8-7.7-15.8-15.8 0-10.3 6.1-15.2 13.6-16.8 81.9-18.1 165.6-16.5 237 26.2 6.1 3.9 9.7 7.4 9.7 16.5s-7.1 15.4-15.2 15.4zm26.9-65.6c-5.2 0-8.7-2.3-12.3-4.2-62.5-37-155.7-51.9-238.6-29.4-4.8 1.3-7.4 2.6-11.9 2.6-10.7 0-19.4-8.7-19.4-19.4s5.2-17.8 15.5-20.7c27.8-7.8 56.2-13.6 97.8-13.6 64.9 0 127.6 16.1 177 45.5 8.1 4.8 11.3 11 11.3 19.7-.1 10.8-8.5 19.5-19.4 19.5zm31-76.2c-5.2 0-8.4-1.3-12.9-3.9-71.2-42.5-198.5-52.7-280.9-29.7-3.6 1-8.1 2.6-12.9 2.6-13.2 0-23.3-10.3-23.3-23.6 0-13.6 8.4-21.3 17.4-23.9 35.2-10.3 74.6-15.2 117.5-15.2 73 0 149.5 15.2 205.4 47.8 7.8 4.5 12.9 10.7 12.9 22.6 0 13.6-11 23.3-23.2 23.3z"
      />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#111111]">
      <div className="mx-auto max-w-[1280px] px-6 py-12 md:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <FooterColumn title={siteConfig.name}>
            <div className="flex flex-col gap-4">
              <FooterLink href="/">Loja</FooterLink>
              <FooterLink href="/recomendados">Recomendados</FooterLink>
            </div>
          </FooterColumn>

          <FooterColumn title="Serviços">
            <div className="flex flex-col gap-4">
              <FooterLink href="/minha-conta/meu-perfil">Minha conta</FooterLink>
              <FooterLink href="/ajuda">Central de ajuda</FooterLink>
              <FooterLink href="/terms?tipoTermo=termosDeServico">Termos de uso</FooterLink>
              <FooterLink href="/terms?tipoTermo=politicaPrivacidade">Política de privacidade</FooterLink>
              <FooterLink href="/minha-conta/minhas-compras">Meus pedidos</FooterLink>
              <FooterLink href="/">Planos</FooterLink>
            </div>
          </FooterColumn>

          <FooterColumn title="Fale com a gente">
            <div className="flex max-w-[320px] flex-col gap-4">
              <p className="text-sm leading-relaxed text-white/70">
                Tem alguma sugestão de pauta, eventos ou deseja apenas fazer uma crítica ou
                sugestão, manda um email pra gente.
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-sm font-semibold text-[#4d9fff] no-underline transition-opacity hover:opacity-80"
              >
                {siteConfig.email}
              </a>
            </div>
          </FooterColumn>

          <FooterColumn title="Nossas redes sociais">
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="transition-opacity hover:opacity-80"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="transition-opacity hover:opacity-80"
              >
                <FacebookIcon />
              </a>
              <a
                href="https://twitter.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="transition-opacity hover:opacity-80"
              >
                <XIcon />
              </a>
              <a
                href="https://open.spotify.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Spotify"
                className="transition-opacity hover:opacity-80"
              >
                <SpotifyIcon />
              </a>
            </div>
          </FooterColumn>
        </div>

        <div className="my-8 h-px w-full bg-white/10" />

        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <SiteLogo size="lg" />
          <div className="flex flex-col items-start gap-1 md:items-end">
            <span className="text-xs text-white/45">
              ©{siteConfig.copyrightYear} – {siteConfig.name}. Todos os direitos reservados.
            </span>
            <span className="text-xs text-white/35">
              Desenvolvido por{" "}
              {siteConfig.credits.url ? (
                <a
                  href={siteConfig.credits.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/50 no-underline transition-colors hover:text-white/70"
                >
                  {siteConfig.credits.author}
                </a>
              ) : (
                siteConfig.credits.author
              )}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
