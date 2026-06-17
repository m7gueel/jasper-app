"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GlowingButton } from "@/components/ui/glowing-button";

const navItems = [
  {
    href: "/",
    label: "Início",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width={16} height={16} fill="currentColor">
        <path d="M8.00001 4.12683L11.3333 7.12683V12.3335H10V8.3335H6.00001V12.3335H4.66668V7.12683L8.00001 4.12683ZM8.00001 2.3335L1.33334 8.3335H3.33334V13.6668H7.33334V9.66683H8.66668V13.6668H12.6667V8.3335H14.6667L8.00001 2.3335Z" />
      </svg>
    ),
  },
  {
    href: "/ajuda",
    label: "Central de ajuda",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width={16} height={16} fill="currentColor">
        <path d="M7.33334 12H8.66668V10.6667H7.33334V12ZM8.00001 1.33337C4.32001 1.33337 1.33334 4.32004 1.33334 8.00004C1.33334 11.68 4.32001 14.6667 8.00001 14.6667C11.68 14.6667 14.6667 11.68 14.6667 8.00004C14.6667 4.32004 11.68 1.33337 8.00001 1.33337ZM8.00001 13.3334C5.06001 13.3334 2.66668 10.94 2.66668 8.00004C2.66668 5.06004 5.06001 2.66671 8.00001 2.66671C10.94 2.66671 13.3333 5.06004 13.3333 8.00004C13.3333 10.94 10.94 13.3334 8.00001 13.3334ZM8.00001 4.00004C6.52668 4.00004 5.33334 5.19337 5.33334 6.66671H6.66668C6.66668 5.93337 7.26668 5.33337 8.00001 5.33337C8.73334 5.33337 9.33334 5.93337 9.33334 6.66671C9.33334 8.00004 7.33334 7.83337 7.33334 10H8.66668C8.66668 8.50004 10.6667 8.33337 10.6667 6.66671C10.6667 5.19337 9.47334 4.00004 8.00001 4.00004Z" />
      </svg>
    ),
  },
];

function isNavItemActive(href: string, pathname: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  navHeight?: number;
  onOpenLogin?: () => void;
  onOpenRegister?: () => void;
}

export default function MobileMenu({ open, onClose, navHeight = 64, onOpenLogin, onOpenRegister }: MobileMenuProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          onClick={onClose}
          style={{
            position: "fixed",
            inset: 0,
            top: navHeight,
            backgroundColor: "rgba(0,0,0,0.4)",
            zIndex: 9998,
          }}
        />
      )}

      {/* Drawer */}
      <div
        style={{
          position: "fixed",
          top: navHeight,
          left: 0,
          width: 280,
          height: `calc(100% - ${navHeight}px)`,
          backgroundColor: "#007bff",
          zIndex: 9999,
          display: "flex",
          flexDirection: "column",
          transform: open ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 0.25s ease",
          borderTop: "1px solid rgba(255,255,255,0.2)",
          overflowY: "auto",
        }}
      >
        {/* Seção login */}
        <div style={{ padding: "20px 20px 16px 20px", borderBottom: "1px solid rgba(255,255,255,0.2)" }}>
          <p style={{
            color: "#ffffff",
            fontSize: 15,
            fontWeight: 700,
            margin: "0 0 14px 0",
            fontFamily: "var(--font-inter), sans-serif",
            lineHeight: 1.3,
          }}>
            Acesse ou cadastre-se
          </p>
          <div style={{ display: "flex", gap: 10 }}>
            <GlowingButton
              glowColor="#ffffff"
              className="flex-1 justify-center text-[13px] font-semibold h-9"
              onClick={onOpenLogin}
            >
              Acessar
            </GlowingButton>
            <GlowingButton
              glowColor="#ffffff"
              className="flex-1 justify-center text-[13px] font-semibold h-9"
              onClick={onOpenRegister}
            >
              Cadastrar
            </GlowingButton>
          </div>
        </div>

        {/* Nav links */}
        <nav style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4, padding: 12 }}>
          {navItems.map((item) => {
            const isActive = isNavItemActive(item.href, pathname);

            return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              aria-current={isActive ? "page" : undefined}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: 12,
                borderRadius: 8,
                color: isActive ? "#007bff" : "#ffffff",
                backgroundColor: isActive ? "#ffffff" : "transparent",
                textDecoration: "none",
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: 15,
                fontWeight: isActive ? 700 : 600,
                transition: "background-color 0.2s ease, color 0.2s ease",
              }}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}
