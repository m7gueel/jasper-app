"use client";

import { useState } from "react";
import SiteLogo from "@/components/SiteLogo";

export default function Navbar() {
  const [searchValue, setSearchValue] = useState("");

  return (
    <div className="fixed top-0 left-0 right-0 z-[995]" style={{ backgroundColor: "rgb(0, 47, 167)" }}>
      <nav className="flex flex-row items-center px-6 py-0 gap-2 justify-center" style={{ minHeight: "60px" }}>
        <div className="flex flex-row items-center gap-4 w-full max-w-[1280px]">
          {/* Logo */}
          <SiteLogo className="shrink-0 text-2xl font-bold tracking-tight" />

          {/* Search */}
          <div className="flex-1 max-w-xl mx-4">
            <div className="flex items-center gap-2 rounded-full px-3 py-1.5" style={{ backgroundColor: "rgba(255,255,255,0.15)" }}>
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14" width="16" height="16" style={{ color: "rgba(255,255,255,0.55)", flexShrink: 0 }}>
                <path d="M9.50332 8.50326H8.97665L8.78998 8.32326C9.44332 7.56326 9.83665 6.57659 9.83665 5.50326C9.83665 3.10992 7.89665 1.16992 5.50332 1.16992C3.10998 1.16992 1.16998 3.10992 1.16998 5.50326C1.16998 7.89659 3.10998 9.83659 5.50332 9.83659C6.57665 9.83659 7.56332 9.44326 8.32332 8.78992L8.50332 8.97659V9.50326L11.8366 12.8299L12.83 11.8366L9.50332 8.50326ZM5.50332 8.50326C3.84332 8.50326 2.50332 7.16326 2.50332 5.50326C2.50332 3.84326 3.84332 2.50326 5.50332 2.50326C7.16332 2.50326 8.50332 3.84326 8.50332 5.50326C8.50332 7.16326 7.16332 8.50326 5.50332 8.50326Z" fill="currentColor" />
              </svg>
              <input
                type="text"
                placeholder="Buscar por produtos, planos e ofertas"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="bg-transparent border-none outline-none text-white placeholder-white/55 text-sm flex-1 min-w-0"
              />
            </div>
          </div>

          {/* Auth buttons */}
          <button className="flex items-center gap-2 cursor-pointer bg-transparent border-none">
            <div className="flex items-center justify-center w-8 h-8 rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.2)" }}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20" fill="white">
                <path d="M10.0002 4.91665C10.9668 4.91665 11.7502 5.69998 11.7502 6.66665C11.7502 7.63331 10.9668 8.41665 10.0002 8.41665C9.0335 8.41665 8.25016 7.63331 8.25016 6.66665C8.25016 5.69998 9.0335 4.91665 10.0002 4.91665ZM10.0002 12.4166C12.4752 12.4166 15.0835 13.6333 15.0835 14.1666V15.0833H4.91683V14.1666C4.91683 13.6333 7.52516 12.4166 10.0002 12.4166ZM10.0002 3.33331C8.1585 3.33331 6.66683 4.82498 6.66683 6.66665C6.66683 8.50831 8.1585 9.99998 10.0002 9.99998C11.8418 9.99998 13.3335 8.50831 13.3335 6.66665C13.3335 4.82498 11.8418 3.33331 10.0002 3.33331ZM10.0002 10.8333C7.77516 10.8333 3.3335 11.95 3.3335 14.1666V16.6666H16.6668V14.1666C16.6668 11.95 12.2252 10.8333 10.0002 10.8333Z" />
              </svg>
            </div>
            <div className="flex flex-col items-start">
              <div className="flex gap-1 text-xs text-white/80">
                <span>Entre</span>
                <span>ou</span>
              </div>
              <span className="text-xs text-white font-semibold">Cadastre-se</span>
            </div>
          </button>

          {/* Help */}
          <button className="p-1 bg-transparent border-none cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="24" height="24" fill="#eeeeee">
              <rect width="16" height="16" fill="currentColor" fillOpacity="0.01" />
              <path d="M7.33334 12H8.66668V10.6667H7.33334V12ZM8.00001 1.33337C4.32001 1.33337 1.33334 4.32004 1.33334 8.00004C1.33334 11.68 4.32001 14.6667 8.00001 14.6667C11.68 14.6667 14.6667 11.68 14.6667 8.00004C14.6667 4.32004 11.68 1.33337 8.00001 1.33337ZM8.00001 13.3334C5.06001 13.3334 2.66668 10.94 2.66668 8.00004C2.66668 5.06004 5.06001 2.66671 8.00001 2.66671C10.94 2.66671 13.3333 5.06004 13.3333 8.00004C13.3333 10.94 10.94 13.3334 8.00001 13.3334ZM8.00001 4.00004C6.52668 4.00004 5.33334 5.19337 5.33334 6.66671H6.66668C6.66668 5.93337 7.26668 5.33337 8.00001 5.33337C8.73334 5.33337 9.33334 5.93337 9.33334 6.66671C9.33334 8.00004 7.33334 7.83337 7.33334 10H8.66668C8.66668 8.50004 10.6667 8.33337 10.6667 6.66671C10.6667 5.19337 9.47334 4.00004 8.00001 4.00004Z" />
            </svg>
          </button>

          {/* Cart */}
          <button className="p-1 bg-transparent border-none cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="#eeeeee">
              <path d="M18 6H16C16 3.79 14.21 2 12 2C9.79 2 8 3.79 8 6H6C4.9 6 4 6.9 4 8V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8C20 6.9 19.1 6 18 6ZM12 4C13.1 4 14 4.9 14 6H10C10 4.9 10.9 4 12 4ZM18 20H6V8H8V10C8 10.55 8.45 11 9 11C9.55 11 10 10.55 10 10V8H14V10C14 10.55 14.45 11 15 11C15.55 11 16 10.55 16 10V8H18V20Z" />
            </svg>
          </button>
        </div>
      </nav>
    </div>
  );
}
