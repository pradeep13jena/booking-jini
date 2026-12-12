"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import { AnimatedButton } from "@/components/AnimatedButton";
import { SectionDivider } from "@/components/layout/SectionDivider";
import { Orangelogo } from "../../lib/image";
import { cn } from "@/lib/utils";

import { LuBuilding2, LuHeart, LuShare2, LuShoppingCart } from "react-icons/lu";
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

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full bg-background">
      {/* Own rails — the header's solid bg covers the global overlay in layout.tsx */}
      <div className="container flex items-center justify-between py-6 px-7.5 border-x border-dashed border-frame">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src={Orangelogo}
            alt="BookingJini Logo"
            className="h-8 w-auto object-contain"
            priority
          />
        </Link>

        <div className="flex items-center gap-3">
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
                // Highlight the current section, including its nested routes
                const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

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
      </div>
      <SectionDivider />
    </header>
  );
}
