"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import { AnimatedButton } from "@/components/AnimatedButton";
import { SectionDivider } from "@/components/layout/SectionDivider";
import { Orangelogo } from "../../lib/image";
import { cn } from "@/lib/utils";

import { LuBuilding2, LuHeart, LuMenu, LuShare2, LuShoppingCart, LuX } from "react-icons/lu";
import type { IconType } from "react-icons";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { pillarHref, type PillarId } from "@/app/platform/pillars";

// Platform dropdown: one tile per pillar, opens that pillar on /platform (icons match /product)
const platformItems: { id: PillarId; label: string; description: string; icon: IconType }[] = [
  { id: "sell-direct", label: "Sell direct", description: "Win bookings on your own channels and keep the full rate.", icon: LuShoppingCart },
  { id: "distribute", label: "Distribute", description: "Fill more rooms on every channel. Update just once.", icon: LuShare2 },
  { id: "manage", label: "Manage", description: "Run your whole hotel on one system, from check-in to night audit.", icon: LuBuilding2 },
  { id: "retain", label: "Retain", description: "Turn first stays into repeat stays, booked direct.", icon: LuHeart },
];

const navigationItems = [
  { label: "Products", href: "/product" },
  { label: "Pricing", href: "/pricing-page" },
  // { label: "Solutions", href: "/solutions-by-segment" },
  { label: "Customers", href: "/customer-case-studies" },
  { label: "Resources", href: "/resources" },
  { label: "Company", href: "/about" },
];

const navItemClass =
  "text-sm font-medium text-[#1E0D01]/80 hover:text-primary transition-colors duration-300 cursor-pointer hover:bg-transparent focus:bg-transparent data-active:bg-transparent data-active:hover:bg-transparent data-active:focus:bg-transparent";

const MOBILE_MENU_ID = "mobile-menu";

// Highlight the current section, including its nested routes
const isActivePath = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  // Close the mobile menu on route change (render-phase reset instead of setState in an effect)
  const [menuPathname, setMenuPathname] = useState(pathname);
  if (menuPathname !== pathname) {
    setMenuPathname(pathname);
    setMenuOpen(false);
  }

  // While open: lock page scroll, Escape closes, and close if the viewport grows into the desktop nav
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktopChange = () => {
      if (desktop.matches) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktopChange);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktopChange);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full bg-background">
      {/* Own rails — the header's solid bg covers the global overlay in layout.tsx */}
      <div className="container flex items-center justify-between px-5 py-4 sm:px-7.5 lg:py-6 border-x border-dashed border-frame">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src={Orangelogo}
            alt="BookingJini Logo"
            className="h-8 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop nav: lg and up only; smaller screens use the menu panel below */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Navigation */}
          <NavigationMenu>
            <NavigationMenuList className="gap-1">
              <NavigationMenuItem>
                <NavigationMenuTrigger
                  className={cn(navItemClass, "data-popup-open:bg-transparent data-open:bg-transparent", pathname === "/platform" && "text-primary")}
                >
                  Platform
                </NavigationMenuTrigger>
                <NavigationMenuContent className="p-2">
                  <ul className="grid w-[min(36rem,calc(100vw-2rem))] grid-cols-1 gap-1 sm:grid-cols-2">
                    {platformItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <li key={item.id}>
                          <NavigationMenuLink
                            render={({ className }) => (
                              <Link href={pillarHref(item.id)} className={cn(className, "group items-start gap-3 rounded-xl p-3 hover:bg-[#FFF1E6] focus:bg-[#FFF1E6]")}>
                                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#FFF1E6] text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                                  <Icon className="size-5" />
                                </span>
                                <span>
                                  <span className="block text-sm font-semibold text-[#1E0D01]">{item.label}</span>
                                  <span className="mt-0.5 line-clamp-2 block text-xs leading-relaxed text-[#1E0D01]/60">{item.description}</span>
                                </span>
                              </Link>
                            )}
                          />
                        </li>
                      );
                    })}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              {navigationItems.map((item) => {
                const isActive = isActivePath(pathname, item.href);

                return (
                  <NavigationMenuItem key={item.label}>
                    <NavigationMenuLink
                      render={({ className }) => (
                        <Link
                          href={item.href}
                          aria-current={isActive ? "page" : undefined}
                          className={cn(className, navItemClass, isActive && "text-primary")}
                        >
                          {item.label}
                        </Link>
                      )}
                      className={navigationMenuTriggerStyle()}
                    />
                  </NavigationMenuItem>
                );
              })}
            </NavigationMenuList>
          </NavigationMenu>

          {/* CTAs */}
          <Link
            href="/#commission-calculator"
            className="rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-medium whitespace-nowrap text-[#1E0D01] transition-colors duration-300 hover:border-primary hover:text-primary"
          >
            Commission calculator
          </Link>
          <AnimatedButton
            text="Get Free Revenue Check"
            href="https://irof.keyio.ai/"
            newTab
            colorDirection="left"
            className="shadow-[0_10px_28px_rgba(249,115,22,0.3)]"
          />
        </div>

        {/* Mobile/tablet menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls={MOBILE_MENU_ID}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="flex size-10 items-center justify-center rounded-xl border border-black/10 bg-white text-[#1E0D01] transition-colors duration-300 hover:border-primary hover:text-primary lg:hidden"
        >
          {menuOpen ? <LuX className="size-5" /> : <LuMenu className="size-5" />}
        </button>
      </div>
      <SectionDivider />

      {/* Mobile/tablet menu panel: fills the viewport below the header (100% = header height) */}
      <nav
        id={MOBILE_MENU_ID}
        aria-label="Main"
        hidden={!menuOpen}
        className="absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto overscroll-contain bg-background lg:hidden"
      >
        <div className="container min-h-full border-x border-dashed border-frame px-5 pt-5 pb-8 sm:px-7.5">
          <p className="px-3 text-xs font-medium uppercase tracking-wider text-[#1E0D01]/50">Platform</p>
          <ul className="mt-2 grid grid-cols-1 gap-1 sm:grid-cols-2">
            {platformItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <Link
                    href={pillarHref(item.id)}
                    onClick={closeMenu}
                    className="group flex items-start gap-3 rounded-xl p-3 transition-colors duration-300 hover:bg-[#FFF1E6] focus-visible:bg-[#FFF1E6]"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#FFF1E6] text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                      <Icon className="size-5" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-[#1E0D01]">{item.label}</span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-[#1E0D01]/60">{item.description}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div aria-hidden className="my-4 border-t border-dashed border-frame" />

          <ul className="flex flex-col gap-1">
            {navigationItems.map((item) => {
              const isActive = isActivePath(pathname, item.href);
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "flex rounded-xl px-3 py-3 text-base font-medium text-[#1E0D01]/80 transition-colors duration-300 hover:bg-[#FFF1E6] hover:text-primary",
                      isActive && "bg-[#FFF1E6] text-primary"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* CTAs: stacked full-width on phone, side by side on tablet */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/#commission-calculator"
              onClick={closeMenu}
              className="flex flex-1 items-center justify-center rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-medium whitespace-nowrap text-[#1E0D01] transition-colors duration-300 hover:border-primary hover:text-primary"
            >
              Commission calculator
            </Link>
            {/* Wrapper catches the click: AnimatedButton has no onClick prop (it opens a new tab anyway) */}
            <div onClick={closeMenu} className="flex flex-1">
              <AnimatedButton
                text="Get Free Revenue Check"
                href="https://irof.keyio.ai/"
                newTab
                colorDirection="left"
                className="w-full justify-center py-3 shadow-[0_10px_28px_rgba(249,115,22,0.3)]"
              />
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
