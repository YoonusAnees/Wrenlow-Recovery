"use client";

import { useEffect, useId, useRef, useState } from "react";

import { usePathname } from "next/navigation";

import { NavLinks } from "./NavLinks";
import { Container } from "@/app/components/ui/Container";
import { getButtonClasses } from "@/app/components/ui/button-styles";

export function MobileNav() {
  const pathname = usePathname();

  return <MobileMenu key={pathname} />;
}

function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const menuId = useId();

  const triggerRef = useRef<HTMLButtonElement>(null);

  const rootRef = useRef<HTMLDivElement>(null);

  function closeMenu() {
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  useEffect(() => {
    if (!isOpen) return;

    const desktop = window.matchMedia("(min-width: 768px)");

    function handleResize(event: MediaQueryListEvent) {
      if (event.matches) {
        setIsOpen(false);
      }
    }

    function handleOutsideClick(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !rootRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    desktop.addEventListener("change", handleResize);

    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      desktop.removeEventListener("change", handleResize);

      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, [isOpen]);

  return (
    <div
      ref={rootRef}
      className="md:hidden"
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          event.preventDefault();
          closeMenu();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsOpen(false);
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => {
          setIsOpen((previous) => !previous);
        }}
        className={getButtonClasses({
          variant: "outline",
          size: "md",
        })}
      >
        {isOpen ? (
          <span aria-hidden="true" className="text-2xl leading-none">
            ×
          </span>
        ) : (
          <span
            aria-hidden="true"
            className="flex size-5 flex-col justify-center gap-1"
          >
            <span className="h-0.5 w-5 rounded-full bg-current" />
            <span className="h-0.5 w-5 rounded-full bg-current" />
            <span className="h-0.5 w-5 rounded-full bg-current" />
          </span>
        )}

        {isOpen ? "Close" : "Menu"}
      </button>

      <nav
        id={menuId}
        hidden={!isOpen}
        aria-label="Primary navigation"
        className="absolute inset-x-0 top-full border-b border-mist bg-background shadow-lg"
      >
        <Container className="py-4">
          <NavLinks layout="mobile" onLinkClick={closeMenu} />
        </Container>
      </nav>
    </div>
  );
}
