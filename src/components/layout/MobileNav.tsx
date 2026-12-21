"use client";

import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BatteryFull,
  BatteryMedium,
  Briefcase,
  Building,
  Building2,
  Calculator,
  ChevronDown,
  ChevronLeft,
  CircleHelp,
  ClipboardCheck,
  Cpu,
  Factory,
  FileDown,
  Fuel,
  GraduationCap,
  Handshake,
  Hospital,
  House,
  Leaf,
  type LucideIcon,
  Mail,
  MessageCircle,
  Network,
  Newspaper,
  Phone,
  PlugZap,
  Server,
  ShieldCheck,
  Snowflake,
  Sun,
  Timer,
  TrendingDown,
  UtilityPole,
  Wallet,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HOME_NAV, HOME_RANGE_HREF, MAIN_NAVIGATION, MORE_PRODUCTS, type NavChild, type NavItem } from "@/data/navigation";
import { cn } from "@/lib/utils";

/**
 * G3 mobile navigation (audit §4). A full-screen sheet (Radix Dialog: focus
 * trap, Escape, scroll lock) with large rows, one expandable group at a time,
 * and a fixed bottom bar: "Request sizing" plus call and WhatsApp.
 * Sheet slides in over 400 ms; rows stagger 40 ms (CSS in globals.css).
 */

const WHATSAPP = `https://wa.me/917000013009?text=${encodeURIComponent(
  "Hello Lith-On Bharat Energy team, I would like to inquire about your BESS and lithium battery systems for my facility."
)}`;

/** The two audience doors at the top of the sheet (design.md §2a). */
const SHEET_DOORS = [
  { label: "For business & utilities", text: "Factories, campuses, hospitals, societies", href: "/products/battery-energy-storage-systems", Icon: Building2 },
  { label: "For homes & shops", text: "Batteries and inverters for power cuts", href: HOME_RANGE_HREF, Icon: House },
];

/** An icon for each sub-link, shown in two-column tiles. */
const LINK_ICONS: Record<string, LucideIcon> = {
  "/resources": FileDown,
  "/calculator": Calculator,
  "/warranty-and-support": ShieldCheck,
  "/solutions#dg-reduction": Fuel,
  "/solutions#peak-shaving": TrendingDown,
  "/solutions#solar-shifting": Sun,
  "/solutions#backup-power": Zap,
  "/solutions#microgrids": Network,
  "/services": Wrench,
  "/grid-services": UtilityPole,
  "/financing": Wallet,
  "/industries#education": GraduationCap,
  "/industries#manufacturing": Factory,
  "/industries#commercial": Building,
  "/industries#residential": Building2,
  "/industries#healthcare": Hospital,
  "/industries#ev-infrastructure": PlugZap,
  "/industries#data-centers": Server,
  "/technology#icebattery": Snowflake,
  "/technology#waveform": Timer,
  "/technology#stack": Cpu,
  "/technology#lifepo4": BatteryFull,
  "/blog": Newspaper,
  "/faqs": CircleHelp,
  "/capabilities": Factory,
  "/case-studies": ClipboardCheck,
  "/certifications": BadgeCheck,
  "/why-lith-on": Award,
  "/sustainability": Leaf,
  "/distributor": Handshake,
  "/careers": Briefcase,
  "/contact": Mail,
};

type ProductView = "business" | "home";

const PRODUCT_DOORS: { view: ProductView; label: string; text: string; Icon: LucideIcon }[] = [
  { view: "business", label: "For business & utilities", text: "50 kWh to 10 MWh", Icon: Building2 },
  { view: "home", label: "For homes & shops", text: "Batteries and inverters", Icon: House },
];

/**
 * One size scale for every menu tile: a 40px white well holding a 20px icon or
 * the product cut-out, a 16px medium label and a 13px description.
 */
const WELL = "flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-white";
const ICON = "size-5 text-lithon-blue";
const LABEL = "block text-body leading-snug font-[500] text-ink";
const SUB = "mt-0.5 block text-[13px] leading-snug text-ink-3";

function Well({ Icon, image }: { Icon?: LucideIcon; image?: string }) {
  return (
    <span className={WELL} aria-hidden="true">
      {image ? <Image src={image} alt="" width={64} height={64} sizes="32px" className="size-8 object-contain mix-blend-multiply" /> : Icon && <Icon className={ICON} strokeWidth={1.75} />}
    </span>
  );
}

const TILE = "flex h-full min-h-[4.75rem] flex-col gap-3 rounded-control bg-surface p-3 transition-colors active:bg-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue";

/** A sub-link as a tile: icon (or, for products, the cut-out), label and figure. Two to a row. */
function LinkTile({ link, onNavigate }: { link: NavChild; onNavigate: () => void }) {
  // Page links get an icon; products their cut-out, or a battery when there is none.
  const pageIcon: LucideIcon | undefined = LINK_ICONS[link.href];
  const image = pageIcon === undefined ? link.image : undefined;
  return (
    <li>
      <Link href={link.href} onClick={onNavigate} className={TILE}>
        <Well Icon={pageIcon ?? BatteryMedium} image={image} />
        <span>
          <span className={LABEL}>{link.label}</span>
          {link.meta && <span className={cn(SUB, "tabular")}>{link.meta}</span>}
        </span>
      </Link>
    </li>
  );
}

function TileGrid({ links, onNavigate }: { links: NavChild[]; onNavigate: () => void }) {
  return (
    <ul className="grid grid-cols-2 gap-2">
      {links.map((c) => (
        <LinkTile key={c.href} link={c} onNavigate={onNavigate} />
      ))}
    </ul>
  );
}

/**
 * A group's links as two-column tiles with icons. Products
 * first asks business or home, then shows only that category's products.
 */
function GroupPanel({ item, view, onView, onNavigate }: { item: NavItem; view: ProductView | null; onView: (v: ProductView | null) => void; onNavigate: () => void }) {
  if (item.label !== "Products") {
    return (
      <div className="space-y-2 pb-5">
        <TileGrid links={[...(item.children ?? []), ...(item.more ?? [])]} onNavigate={onNavigate} />
        <Link href={item.href} onClick={onNavigate} className="inline-flex min-h-11 items-center gap-2 text-body font-[500] text-lithon-blue">
          {item.overview}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    );
  }
  if (view === null) {
    return (
      <div className="space-y-2 pb-5">
        <ul className="grid grid-cols-2 gap-2">
          {PRODUCT_DOORS.map((d) => (
            <li key={d.view}>
              <button type="button" onClick={() => onView(d.view)} className={cn(TILE, "w-full text-left")}>
                <Well Icon={d.Icon} />
                <span>
                  <span className={LABEL}>{d.label}</span>
                  <span className={SUB}>{d.text}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <TileGrid links={item.more ?? []} onNavigate={onNavigate} />
        <Link href={item.href} onClick={onNavigate} className="inline-flex min-h-11 items-center gap-2 text-body font-[500] text-lithon-blue">
          {item.overview}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    );
  }
  const business = view === "business";
  return (
    <div className="space-y-3 pb-5">
      <button
        type="button"
        onClick={() => onView(null)}
        className="-ml-1 inline-flex min-h-11 items-center gap-1 rounded-sm pr-2 text-small font-[500] text-ink-2 focus-visible:outline-2 focus-visible:outline-lithon-blue"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        {business ? "For business & utilities" : "For homes & shops"}
      </button>
      {business ? (
        <>
          <TileGrid links={item.children ?? []} onNavigate={onNavigate} />
          <p className="pt-2 text-label text-ink-3">More systems</p>
          <TileGrid links={MORE_PRODUCTS} onNavigate={onNavigate} />
          <Link href="/products/battery-energy-storage-systems" onClick={onNavigate} className="inline-flex min-h-11 items-center gap-2 text-body font-[500] text-lithon-blue">
            All storage systems
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </>
      ) : (
        <>
          <TileGrid links={HOME_NAV} onNavigate={onNavigate} />
          <Link href={HOME_RANGE_HREF} onClick={onNavigate} className="inline-flex min-h-11 items-center gap-2 text-body font-[500] text-lithon-blue">
            Home & small business range
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </>
      )}
    </div>
  );
}

export function MobileNav({ open, onOpenChange, pathname }: { open: boolean; onOpenChange: (open: boolean) => void; pathname: string }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [productView, setProductView] = useState<ProductView | null>(null);
  const close = () => onOpenChange(false);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label="Open menu"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue"
        >
          <span aria-hidden="true" className="flex w-[18px] flex-col gap-[5px]">
            <span className="h-[1.5px] w-full rounded-full bg-current" />
            <span className="h-[1.5px] w-full rounded-full bg-current" />
            <span className="h-[1.5px] w-2/3 rounded-full bg-current" />
          </span>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="mobile-sheet-overlay fixed inset-0 z-[60] bg-black/30 lg:hidden" />
        <Dialog.Content
          aria-describedby={undefined}
          className="mobile-sheet fixed inset-0 z-[61] flex flex-col bg-white lg:hidden"
          onOpenAutoFocus={(e) => {
            // Focus the close button rather than the first link.
            e.preventDefault();
            (e.currentTarget as HTMLElement).querySelector<HTMLElement>("[data-sheet-close]")?.focus();
          }}
        >
          <Dialog.Title className="sr-only">Menu</Dialog.Title>

          {/* Top bar mirrors the header */}
          <div className="flex h-20 shrink-0 items-center justify-between border-b border-line px-4 sm:px-6">
            <Link href="/" onClick={close} aria-label="Lith-On Bharat Energy home" className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lithon-blue">
              <Image src="/images/logo/logo-dark.png" alt="" width={532} height={133} className="h-9 w-auto" />
            </Link>
            <Dialog.Close asChild>
              <button
                type="button"
                data-sheet-close=""
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          {/* Groups */}
          <nav aria-label="Main" className="flex-1 scroll-soft overflow-y-auto overscroll-contain px-4 pb-8 sm:px-6" data-lenis-prevent="">
            <ul data-nav-row="" style={{ animationDelay: "40ms" }} className="grid grid-cols-2 gap-3 pt-4 pb-2">
                {SHEET_DOORS.map((d) => (
                  <li key={d.href}>
                    <Link
                      href={d.href}
                      onClick={close}
                      className={cn(TILE, "group")}
                    >
                      <span className="flex items-start justify-between">
                        <Well Icon={d.Icon} />
                        <ArrowRight className="mt-1 h-4 w-4 text-lithon-blue transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
                      </span>
                      <span>
                        <span className={LABEL}>{d.label}</span>
                        <span className={SUB}>{d.text}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            <ul>
              {MAIN_NAVIGATION.map((item, i) => {
                const isOpen = expanded === item.label;
                const panelId = `sheet-${item.label.toLowerCase()}`;
                const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href)) || (item.children?.some((c) => pathname === c.href.split("#")[0]) ?? false);
                return (
                  <li key={item.label} data-nav-row="" style={{ animationDelay: `${80 + i * 40}ms` }} className="border-b border-line">
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        onClick={close}
                        aria-current={pathname === item.href ? "page" : undefined}
                        className={cn(
                          "flex min-h-16 flex-1 items-center text-heading-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue",
                          isActive ? "text-lithon-blue" : "text-ink"
                        )}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        aria-label={`${item.label} links`}
                        onClick={() => {
                          setExpanded(isOpen ? null : item.label);
                          setProductView(null);
                        }}
                        className="flex h-12 w-12 items-center justify-center rounded-full text-ink-2 hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue"
                      >
                        <ChevronDown className={cn("h-5 w-5 transition-transform duration-300 motion-reduce:transition-none", isOpen && "rotate-180")} aria-hidden="true" />
                      </button>
                    </div>
                    <div
                      id={panelId}
                      className={cn(
                        "grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      )}
                    >
                      <div className="overflow-hidden" inert={!isOpen}>
                        <GroupPanel item={item} view={productView} onView={setProductView} onNavigate={close} />
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div data-nav-row="" style={{ animationDelay: "320ms" }} className="mt-8 space-y-1 text-small text-ink-3">
              <a href="mailto:tech@lith-onbharat.com" className="inline-flex min-h-11 items-center text-lithon-blue">
                tech@lith-onbharat.com
              </a>
              <p>A-162, Arihant Business Centre, Sector 136, Noida</p>
            </div>
          </nav>

          {/* Fixed actions */}
          <div className="shrink-0 border-t border-line bg-white px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6">
            <Link
              href="/contact?type=assessment"
              onClick={close}
              className="flex h-13 min-h-12 w-full items-center justify-center gap-2 rounded-full bg-lithon-red-ink text-body font-[500] text-white transition-colors hover:bg-lithon-red-ink-hover active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue"
            >
              Request sizing
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <a href="tel:+917000013009" className="flex min-h-11 items-center justify-center gap-2 rounded-full border border-line text-small font-[500] text-ink hover:bg-surface">
                <Phone className="h-4 w-4 text-lithon-blue" aria-hidden="true" />
                Call
              </a>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center justify-center gap-2 rounded-full border border-line text-small font-[500] text-ink hover:bg-surface">
                <MessageCircle className="h-4 w-4 text-lithon-blue" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
