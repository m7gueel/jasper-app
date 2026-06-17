"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import SiteLogo from "@/components/SiteLogo";
import LoginModal from "@/components/LoginModal";
import RegisterModal from "@/components/RegisterModal";
import ForgotPasswordModal from "@/components/ForgotPasswordModal";
import RecoverPasswordModal from "@/components/RecoverPasswordModal";
import MobileMenu from "@/components/MobileMenu";
import CartNavButton from "@/components/CartNavButton";
import CartHeader from "@/components/CartHeader";
import SearchResultsPanel from "@/components/SearchResultsPanel";
import { searchCatalog } from "@/lib/search-catalog";

// ── SVG icons ─────────────────────────────────────────────────────────────────

const SearchSVG = () => (
  <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14" width={16} height={16} fill="currentColor">
    <path d="M9.50332 8.50326H8.97665L8.78998 8.32326C9.44332 7.56326 9.83665 6.57659 9.83665 5.50326C9.83665 3.10992 7.89665 1.16992 5.50332 1.16992C3.10998 1.16992 1.16998 3.10992 1.16998 5.50326C1.16998 7.89659 3.10998 9.83659 5.50332 9.83659C6.57665 9.83659 7.56332 9.44326 8.32332 8.78992L8.50332 8.97659V9.50326L11.8366 12.8299L12.83 11.8366L9.50332 8.50326ZM5.50332 8.50326C3.84332 8.50326 2.50332 7.16326 2.50332 5.50326C2.50332 3.84326 3.84332 2.50326 5.50332 2.50326C7.16332 2.50326 8.50332 3.84326 8.50332 5.50326C8.50332 7.16326 7.16332 8.50326 5.50332 8.50326Z" />
  </svg>
);

const MenuSVG = () => (
  <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={24} height={24} fill="currentColor">
    <path d="M3 18H21V16H3V18ZM3 13H21V11H3V13ZM3 6V8H21V6H3Z" />
  </svg>
);

const UserSVG = () => (
  <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width={20} height={20} fill="currentColor" style={{ color: "#202020" }}>
    <path d="M10.0002 4.91665C10.9668 4.91665 11.7502 5.69998 11.7502 6.66665C11.7502 7.63331 10.9668 8.41665 10.0002 8.41665C9.0335 8.41665 8.25016 7.63331 8.25016 6.66665C8.25016 5.69998 9.0335 4.91665 10.0002 4.91665ZM10.0002 12.4166C12.4752 12.4166 15.0835 13.6333 15.0835 14.1666V15.0833H4.91683V14.1666C4.91683 13.6333 7.52516 12.4166 10.0002 12.4166ZM10.0002 3.33331C8.1585 3.33331 6.66683 4.82498 6.66683 6.66665C6.66683 8.50831 8.1585 9.99998 10.0002 9.99998C11.8418 9.99998 13.3335 8.50831 13.3335 6.66665C13.3335 4.82498 11.8418 3.33331 10.0002 3.33331ZM10.0002 10.8333C7.77516 10.8333 3.3335 11.95 3.3335 14.1666V16.6666H16.6668V14.1666C16.6668 11.95 12.2252 10.8333 10.0002 10.8333Z" />
  </svg>
);

const HelpSVG = () => (
  <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width={24} height={24} fill="currentColor" style={{ color: "#eeeeee" }}>
    <rect width={16} height={16} fill="currentColor" fillOpacity={0.01} />
    <path d="M7.33334 12H8.66668V10.6667H7.33334V12ZM8.00001 1.33337C4.32001 1.33337 1.33334 4.32004 1.33334 8.00004C1.33334 11.68 4.32001 14.6667 8.00001 14.6667C11.68 14.6667 14.6667 11.68 14.6667 8.00004C14.6667 4.32004 11.68 1.33337 8.00001 1.33337ZM8.00001 13.3334C5.06001 13.3334 2.66668 10.94 2.66668 8.00004C2.66668 5.06004 5.06001 2.66671 8.00001 2.66671C10.94 2.66671 13.3333 5.06004 13.3333 8.00004C13.3333 10.94 10.94 13.3334 8.00001 13.3334ZM8.00001 4.00004C6.52668 4.00004 5.33334 5.19337 5.33334 6.66671H6.66668C6.66668 5.93337 7.26668 5.33337 8.00001 5.33337C8.73334 5.33337 9.33334 5.93337 9.33334 6.66671C9.33334 8.00004 7.33334 7.83337 7.33334 10H8.66668C8.66668 8.50004 10.6667 8.33337 10.6667 6.66671C10.6667 5.19337 9.47334 4.00004 8.00001 4.00004Z" />
  </svg>
);

// ── Search input ──────────────────────────────────────────────────────────────

type SearchBarProps = {
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  onFocus?: () => void;
  inputRef?: React.RefObject<HTMLInputElement | null>;
};

function SearchBar({
  placeholder = "Buscar por produtos, planos e ofertas",
  value,
  onChange,
  onFocus,
  inputRef,
}: SearchBarProps) {
  return (
    <div className="flex items-center gap-2 w-full bg-white/15 border border-white/25 rounded-full px-4 py-2">
      <span className="text-white/60 flex-shrink-0"><SearchSVG /></span>
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={onFocus}
        placeholder={placeholder}
        className="flex-1 bg-transparent outline-none text-white placeholder:text-white/50 text-[15px] min-w-0"
      />
    </div>
  );
}

// ── Icon button ───────────────────────────────────────────────────────────────

function IconBtn({ label, children, onClick }: { label: string; children: React.ReactNode; onClick?: () => void }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className="flex items-center justify-center w-10 h-10 bg-transparent border-none cursor-pointer">
      {children}
    </button>
  );
}

// ── Header ────────────────────────────────────────────────────────────────────

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isCartPage = pathname === "/cart";
  const isCheckoutFlowPage = pathname.startsWith("/checkout/");
  const usesCartHeader = isCartPage || isCheckoutFlowPage;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);
  const [recoverPasswordOpen, setRecoverPasswordOpen] = useState(false);
  const [navHeight, setNavHeight] = useState(64);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchPanelRef = useRef<HTMLDivElement>(null);

  const searchResults = useMemo(() => searchCatalog(searchQuery), [searchQuery]);
  const showSearchPanel = searchOpen && searchQuery.trim().length > 0;

  const openLogin = () => {
    setMenuOpen(false);
    setRegisterOpen(false);
    setForgotPasswordOpen(false);
    setRecoverPasswordOpen(false);
    setLoginOpen(true);
  };

  const openRegister = () => {
    setMenuOpen(false);
    setLoginOpen(false);
    setForgotPasswordOpen(false);
    setRecoverPasswordOpen(false);
    setRegisterOpen(true);
  };

  const openForgotPassword = () => {
    setMenuOpen(false);
    setLoginOpen(false);
    setRegisterOpen(false);
    setRecoverPasswordOpen(false);
    setForgotPasswordOpen(true);
  };

  const closeAuth = () => {
    setLoginOpen(false);
    setRegisterOpen(false);
    setForgotPasswordOpen(false);
    setRecoverPasswordOpen(false);
  };

  useEffect(() => {
    const measure = () => {
      if (navRef.current) setNavHeight(navRef.current.offsetHeight);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    if (!showSearchPanel) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setSearchQuery("");
      }
    };

    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (navRef.current?.contains(target)) return;
      if (searchPanelRef.current?.contains(target)) return;
      setSearchOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onPointerDown);
    };
  }, [showSearchPanel]);

  useEffect(() => {
    if (!isHome) { setScrolled(true); return; }
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  const bg = scrolled || menuOpen ? "#007bff" : "transparent";

  if (usesCartHeader) {
    return <CartHeader />;
  }

  return (
    <>
    <LoginModal
      open={loginOpen}
      onClose={closeAuth}
      onOpenRegister={() => {
        setLoginOpen(false);
        setRegisterOpen(true);
      }}
      onOpenForgotPassword={() => {
        setLoginOpen(false);
        setForgotPasswordOpen(true);
      }}
    />
    <RegisterModal
      open={registerOpen}
      onClose={closeAuth}
      onOpenLogin={() => {
        setRegisterOpen(false);
        setLoginOpen(true);
      }}
    />
    <ForgotPasswordModal
      open={forgotPasswordOpen}
      onClose={closeAuth}
      onOpenLogin={() => {
        setForgotPasswordOpen(false);
        setLoginOpen(true);
      }}
      onOpenRecoverCode={() => {
        setForgotPasswordOpen(false);
        setRecoverPasswordOpen(true);
      }}
    />
    <RecoverPasswordModal
      open={recoverPasswordOpen}
      onClose={closeAuth}
      onOpenForgotPassword={() => {
        setRecoverPasswordOpen(false);
        setForgotPasswordOpen(true);
      }}
      onOpenLogin={() => {
        setRecoverPasswordOpen(false);
        setLoginOpen(true);
      }}
    />
    <MobileMenu
      open={menuOpen}
      onClose={() => setMenuOpen(false)}
      navHeight={navHeight}
      onOpenLogin={openLogin}
      onOpenRegister={openRegister}
    />
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-[10000] transition-colors duration-300"
      style={{ backgroundColor: bg }}
    >
      {/* ── DESKTOP (md+): uma linha ── */}
      <div className="hidden md:flex items-center gap-2 w-full max-w-[1280px] mx-auto px-6 h-16">
        {/* Logo */}
        <SiteLogo className="flex-shrink-0" />

        {/* Search */}
        <div className="flex-1 px-4">
          <SearchBar
            value={searchQuery}
            onChange={(value) => {
              setSearchQuery(value);
              setSearchOpen(true);
            }}
            onFocus={() => setSearchOpen(true)}
            inputRef={searchInputRef}
          />
        </div>

        {/* User */}
        <div className="flex items-center gap-2 px-2">
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center flex-shrink-0">
            <UserSVG />
          </div>
          <div className="flex flex-col items-start gap-[2px]">
            <button
              type="button"
              onClick={openLogin}
              className="flex items-baseline gap-1 border-none bg-transparent p-0 cursor-pointer"
            >
              <span className="text-white text-[14px] font-bold leading-none">Entre</span>
              <span className="text-white/65 text-[13px] leading-none">ou</span>
            </button>
            <button
              type="button"
              onClick={openRegister}
              className="border-none bg-transparent p-0 cursor-pointer text-white text-[15px] font-bold leading-none"
            >
              Cadastre-se
            </button>
          </div>
        </div>

        <IconBtn label="Ajuda"><HelpSVG /></IconBtn>
        <CartNavButton />
      </div>

      {/* ── MOBILE (< md): duas linhas ── */}
      <div className="flex md:hidden flex-col px-4 py-3 gap-2">
        {/* Linha 1: menu | logo | sacola */}
        <div className="flex items-center justify-between">
          <IconBtn label={menuOpen ? "Fechar menu" : "Menu"} onClick={() => setMenuOpen((v) => !v)}>
            {menuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={24} height={24} fill="currentColor" style={{ color: "#eeeeee" }}>
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
              </svg>
            ) : (
              <MenuSVG />
            )}
          </IconBtn>

          <SiteLogo size="sm" />

          <CartNavButton />
        </div>

        {/* Linha 2: search full width */}
        <SearchBar
          placeholder="Buscar por produto ou assinatura"
          value={searchQuery}
          onChange={(value) => {
            setSearchQuery(value);
            setSearchOpen(true);
          }}
          onFocus={() => setSearchOpen(true)}
          inputRef={searchInputRef}
        />
      </div>
    </nav>
    {showSearchPanel ? (
      <SearchResultsPanel
        ref={searchPanelRef}
        query={searchQuery}
        results={searchResults}
        topOffset={navHeight}
      />
    ) : null}
    </>
  );
}
