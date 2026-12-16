"use client";

import Link from "next/link";
import Image from "next/image";

import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

import { Orangelogo } from "../../lib/image";
import { SectionDivider } from "@/components/layout/SectionDivider";
import { pillarHref } from "@/app/platform/pillars";

const footerSections = [
  {
    title: "Company",
    links: [
      {
        label: "About",
        href: "/about",
      },
      {
        label: "Customers",
        href: "/customer-case-studies",
      },
      {
        label: "Resources",
        href: "/resources",
      },
      {
        // No careers page yet: the careers card on About
        label: "Careers",
        href: "/about#careers",
      },
      {
        label: "Contact",
        href: "/contact",
      },
    ],
  },
  // {
  //   title: "Solutions",
  //   links: [
  //     {
  //       label: "Independent Hotels",
  //       href: "/solutions-by-segment#hotels",
  //     },
  //     {
  //       label: "Hotel Groups",
  //       href: "/solutions-by-segment#hotel-groups",
  //     },
  //     {
  //       label: "Homestays",
  //       href: "/solutions-by-segment#operators",
  //     },
  //     {
  //       label: "Tourism Boards",
  //       href: "/solutions-by-segment#operators",
  //     },
  //   ],
  // },
  {
    title: "Platform",
    links: [
      {
        // No dedicated page yet: opens the Sell direct pillar, which covers the Booking Engine
        label: "Sell Direct",
        href: "/platform?pillar=sell-direct#pillars",
      },
      {
        label: "Distribute",
        href: "/platform?pillar=distribute#pillars",
      },
      {
        label: "Manage",
        href: "/platform?pillar=manage#pillars",
      },
      {
        label: "Retain",
        href: "/platform?pillar=retain#pillars",
      },
    ],
  },
  {
    title: "Legal",
    // TODO: /privacy and /terms pages don't exist yet; they need the client's legal copy
    links: [
      {
        label: "Cancellation Policy",
        href: "/cancellation-policy",
      },
      {
        label: "Terms & Conditions",
        href: "/terms-conditions",
      },
      {
        label: "Privacy Policy",
        href: "/privacy-policy",
      },
      {
        label: "Refunds Policy",
        href: "/refund-policy",
      },
    ],
  },
];

// TODO: real profile URLs from the client
const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/bookingjini",
    icon: FaFacebookF,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/bookingjini/",
    icon: FaLinkedinIn,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/bookingjini/",
    icon: FaInstagram,
  },
  {
    label: "Youtube",
    href: "https://www.youtube.com/@bookingjini",
    icon: FaYoutube,
  },
];

export function Footer() {
  return (
    <footer className="w-full">
      <SectionDivider />
      <div className="container mx-auto px-6 py-12 lg:px-8 lg:py-14">
        {/* Main Footer */}
        {/* Phone: brand row + 2-col links; tablet: brand row + 4 cols; desktop: original 5-col row */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 md:gap-10 lg:grid-cols-[1.8fr_repeat(4,1fr)] lg:gap-16">
          {/* Brand */}
          <div className="col-span-2 max-w-sm py-4 md:col-span-4 lg:col-span-1">
            <Link href="/" className="inline-flex items-center">
              <Image
                src={Orangelogo}
                alt="Bookingjini"
                className="h-10 w-auto object-contain"
              />
            </Link>

            <p className="mt-4 max-w-sm text-base leading-7 text-muted-foreground opacity-60 font-medium font-heading">
              The leading direct booking platform engineered to reduce hotel
              dependence on high commission OTAs.
            </p>

            {/* Social Links */}
            <div className="mt-4 flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <Link
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 text-muted-foreground hover:bg-primary hover:text-white"
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Footer Sections */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-heading font-medium text-xl text-muted-foreground md:text-2xl">
                {section.title}
              </h3>

              <ul className="mt-5 space-y-4 md:mt-7 md:space-y-5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="font-subheading text-base font-medium text-muted-foreground opacity-60 transition-colors duration-300 hover:opacity-100"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="mt-12 bg-white rounded-xl text-sm px-5 py-5 font-medium text-muted-foreground opacity-60 md:mt-16 md:text-base md:px-7 md:py-6">
          © 2026 Bookingjini. All rights reserved. Registered trademark of
          Bookingjini technologies.
        </div>
      </div>
    </footer>
  );
}
