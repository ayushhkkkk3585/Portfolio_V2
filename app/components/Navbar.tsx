
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

interface NavItem {
  index: string;
  label: string;
  href: string;
  matchPath?: string;
}

const NAV_ITEMS: NavItem[] = [
  { index: "01", label: "Home", href: "/", matchPath: "/" },
  { index: "02", label: "Experience", href: "/#experience" },
  { index: "03", label: "Tech", href: "/work/tech", matchPath: "/work/tech" },
  { index: "04", label: "Visuals", href: "/work/visuals", matchPath: "/work/visuals" },
  { index: "05", label: "Contact", href: "/#contact" },
];

function NavbarContent({ pathname }: { pathname: string | null }) {
  const routeKey = pathname ?? "__pending__";
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const menuOpen = openKey === routeKey;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenKey(null);
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(e.target as Node)
      ) {
        setOpenKey(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [menuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setOpenKey(null);

    if (pathname === "/" && href.startsWith("/#")) {
      const targetId = href.slice(2);
      const target = document.getElementById(targetId);

      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
        window.history.replaceState(null, "", `#${targetId}`);
      }
    } else if (pathname === "/" && href === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", "/");
    }
  };

  const isActive = (item: NavItem) => {
    if (!pathname || !item.matchPath) return false;
    return pathname === item.matchPath;
  };

  const showBar = scrolled || menuOpen;

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${showBar
          ? "border-b border-[#211c17]/12 bg-[#e1dcc3]/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
        }`}
    >
      <nav
        aria-label="Primary navigation"
        className="flex w-full items-center justify-between px-5 py-4 text-[#211c17] md:px-12 md:py-5"
      >
        {/* Logo and Profile Picture */}
        <Link
          href="/"
          onClick={(e) => handleNavClick(e, "/")}
          className="group flex items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#570b0b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e1dcc3]"
        >
          <Image
            src="/sitepfp.jpeg"
            alt=""
            width={30}
            height={30}
            priority
            sizes="30px"
            className="h-7 w-7 rounded-full object-cover transition-transform duration-300 group-hover:scale-105 md:h-[30px] md:w-[30px]"
          />

          <span className="font-sans text-sm font-medium tracking-[-0.015em] md:text-[15px]">
            U good bruh?
          </span>
        </Link>

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-8 md:flex lg:gap-9">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  aria-current={active ? "page" : undefined}
                  className={`group relative inline-flex items-center py-1 font-sans text-[12px] font-medium uppercase tracking-[0.16em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#570b0b] focus-visible:ring-offset-4 focus-visible:ring-offset-[#e1dcc3] ${active
                      ? "text-[#570b0b]"
                      : "text-[#211c17]/75 hover:text-[#211c17]"
                    }`}
                >
                  <span>{item.label}</span>

                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left bg-[#570b0b] transition-transform duration-200 ease-out motion-reduce:transition-none ${active
                        ? "scale-x-100"
                        : "scale-x-0 opacity-50 group-hover:scale-x-100"
                      }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() =>
            setOpenKey((prev) =>
              prev === routeKey ? null : routeKey
            )
          }
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#211c17]/20 text-[#211c17] transition-all duration-150 hover:border-[#570b0b]/60 hover:text-[#570b0b] active:scale-95 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#570b0b] md:hidden"
        >
          {menuOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile navigation drawer */}
      <div
        id="mobile-nav-menu"
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none md:hidden ${menuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
          }`}
        aria-hidden={!menuOpen}
      >
        <div className="min-h-0">
          <ul className="divide-y divide-[#211c17]/12 border-t border-[#211c17]/12 px-5 pb-4 pt-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={(e) => handleNavClick(e, item.href)}
                    aria-current={active ? "page" : undefined}
                    className={`group flex items-center justify-between py-3.5 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#570b0b] ${active
                        ? "text-[#570b0b]"
                        : "text-[#211c17] hover:text-[#570b0b]"
                      }`}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-sans text-[11px] font-medium tabular-nums text-[#570b0b]/75">
                        {item.index}
                      </span>

                      <span className="font-serif text-[26px] leading-none">
                        {item.label}
                      </span>
                    </span>

                    {active && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#570b0b]"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </header>
  );
}

function NavbarWithPathname() {
  const pathname = usePathname();

  return <NavbarContent pathname={pathname} />;
}

export default function Navbar() {
  return (
    <Suspense fallback={<NavbarContent pathname={null} />}>
      <NavbarWithPathname />
    </Suspense>
  );
}
