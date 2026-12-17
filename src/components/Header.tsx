"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Icon } from "@once-ui-system/core";
import { about, contact, cv, person, routes, saas, work } from "@/resources";
import styles from "./Header.module.scss";

const links = [
  { label: "Projets", href: work.path, enabled: routes["/work"] },
  { label: "Services", href: saas.path, enabled: routes["/services/creation-saas"] },
  { label: "À propos", href: about.path, enabled: routes["/about"] },
  { label: "CV", href: cv.path, enabled: routes["/cv"] },
].filter((link) => link.enabled);

/** The site's only navigation: a dark floating pill, as on Arcline. */
export const Header = () => {
  const pathname = usePathname() ?? "";
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Keeps page content clear of the fixed bar. */}
      <div className={styles.spacer} aria-hidden="true" />
      <header className={styles.header}>
        <nav
          className={`${styles.nav} ${open ? styles.open : ""}`}
          aria-label="Navigation principale"
        >
          <div className={styles.bar}>
            <Link href="/" className={styles.logo} aria-label={`${person.name}, accueil`}>
              <span className={styles.logoMark} aria-hidden="true" />
              youness
            </Link>

            <ul className={styles.links}>
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={pathname.startsWith(link.href) ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <Link href={contact.path} className={styles.cta}>
              Discutons
              <span aria-hidden="true">
                <Icon name="arrowUpRight" size="xs" />
              </span>
            </Link>

            <button
              type="button"
              className={styles.burger}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              onClick={() => setOpen((value) => !value)}
            >
              <i />
              <i />
            </button>
          </div>

          <ul id="menu-mobile" className={styles.menu}>
            {[...links, { label: "Contact", href: contact.path }].map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
};
