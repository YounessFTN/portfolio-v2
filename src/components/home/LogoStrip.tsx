import Link from "next/link";
import styles from "./LogoStrip.module.scss";

/* Wordmarks of the products and clients shipped, taken from their own sites. */

const Rzner = () => (
  <span className={styles.rzner} aria-label="Rzner" role="img">
    <span aria-hidden="true">R</span>
    <svg viewBox="256 256 512 512" aria-hidden="true">
      <path
        d="M287 256 H697 C736 256 767 287 767 326 C767 350 755 373 735 390 L470 606 C455 619 445 634 445 655 C445 676 462 691 485 691 H767 L679 768 H327 C288 768 256 737 256 698 C256 674 268 652 286 636 L551 420 C567 405 578 389 578 370 C578 349 562 333 541 333 H287 Z"
        fill="currentColor"
      />
    </svg>
    <span aria-hidden="true">ner</span>
  </span>
);

const Qoul = () => <span className={styles.qoul}>Qoul</span>;

const Sabriom = () => (
  <span className={styles.sabriom}>
    <svg viewBox="0 0 100 52" aria-hidden="true">
      <path
        d="M44.84 51.33C43.76 51.03 43.01 49.91 43.16 48.81C43.24 48.15 43.23 48.17 46 43.16C47.27 40.85 49.31 37.13 50.31 35.29C51.53 33.03 52.46 31.37 52.81 30.84C54.28 28.62 56.55 27 59.06 26.36C60.3 26.05 60.47 26.03 64.87 25.98L69.02 25.94L69.6 25.78C71.53 25.27 73.17 24.15 74.18 22.66C74.47 22.24 76.2 19.15 76.65 18.27C77.63 16.31 79.4 14.77 81.4 14.1C82.63 13.69 82.44 13.69 90.89 13.71L98.49 13.73L98.86 13.9C99.56 14.22 99.94 14.75 99.99 15.48C100.03 16.06 99.82 16.64 99.1 17.91C98.77 18.48 97.88 20.05 97.11 21.4C96.34 22.76 95.39 24.45 95 25.15C93.55 27.75 93.14 28.35 92.27 29.21C90.96 30.52 89.32 31.37 87.34 31.76C87.15 31.8 85.53 31.85 83.6 31.88C79.83 31.93 79.65 31.95 78.44 32.35C77.05 32.81 75.65 33.76 74.83 34.8C74.4 35.33 74.1 35.85 72.2 39.31C68.18 46.7 68 46.98 66.74 48.25C65.18 49.81 63.42 50.77 61.25 51.25C60.67 51.37 60.54 51.37 52.89 51.39C46.82 51.4 45.05 51.39 44.84 51.33ZM1.64 42.08C0.5 41.78-0.14 40.81 0.06 39.67C0.15 39.16 1.18 37.17 2.88 34.2C3.21 33.62 3.9 32.39 4.41 31.48C8.34 24.42 8.34 24.42 9.4 23.32C10.99 21.66 12.81 20.68 15.09 20.23C15.57 20.13 16.31 20.12 21.56 20.08C27.4 20.05 27.5 20.04 28.1 19.91C30.9 19.28 33.04 17.74 34.48 15.31C34.69 14.95 35.36 13.74 35.96 12.62C36.57 11.51 37.51 9.75 38.07 8.72C39.81 5.5 39.94 5.27 40.22 4.83C41.84 2.28 44.41 0.54 47.11 0.15C47.86 0.04 65.27-0.04 65.9 0.06C67.28 0.29 68.08 1.62 67.7 3.07C67.6 3.46 67.28 4.06 64.78 8.63C64.21 9.67 63.64 10.73 63.51 10.96C59.69 18.04 58.72 19.81 58.25 20.48C56.44 23.08 53.94 24.84 50.97 25.58C49.71 25.91 49.49 25.92 44.16 25.92C38.92 25.92 38.01 25.95 36.82 26.2C34.97 26.57 33.07 27.49 31.71 28.69C30.46 29.77 29.64 30.91 27.95 33.9C26.27 36.87 26.13 37.12 25.73 37.67C24 40.11 21.29 41.7 18.23 42.1C17.06 42.25 2.23 42.23 1.64 42.08Z"
        fill="currentColor"
      />
    </svg>
    sabriom
  </span>
);

const ElementorMcp = () => (
  <span className={styles.elementor}>
    <svg viewBox="0 0 596 596" aria-hidden="true">
      <path
        d="M565.5 0H29.8C13.6 0 0 13.6 0 29.8v535.7c0 16.2 13.6 29.8 29.8 29.8h535.7c16.2 0 29.8-13.6 29.8-29.8V29.8C595.3 13.6 581.7 0 565.5 0ZM218.6 429.5h-52.7V165.8h52.7v263.7Zm211.7 0H271.3v-52.7h159v52.7Zm0-105.5H271.3v-52.7h159V324Zm0-105.4H271.3v-52.8h159v52.8Z"
        fill="currentColor"
      />
    </svg>
    elementor mcp
  </span>
);

const PromoSap = () => <span className={styles.promosap}>Promo sap</span>;

const logos = [
  { name: "Rzner", href: "/work/rzner", Logo: Rzner },
  { name: "Qoul", href: "/work/qoul", Logo: Qoul },
  { name: "Sabriom", href: "/work/sabriom", Logo: Sabriom },
  { name: "Elementor MCP", href: "/work/mcp-elementor", Logo: ElementorMcp },
  { name: "Promo Sap", href: "/work/promosap", Logo: PromoSap },
];

export const LogoStrip = () => (
  <section className={styles.strip} aria-labelledby="logos-title">
    <p id="logos-title" className={styles.label}>
      Mes SaaS et mes clients, en production
    </p>
    <div className={styles.marquee}>
      {[0, 1].map((copy) => (
        <ul key={copy} className={styles.track} aria-hidden={copy === 1 || undefined}>
          {logos.map(({ name, href, Logo }) => (
            <li key={name}>
              <Link
                href={href}
                className={styles.logo}
                aria-label={`${name} : étude de cas`}
                tabIndex={copy === 1 ? -1 : undefined}
              >
                <Logo />
              </Link>
            </li>
          ))}
        </ul>
      ))}
    </div>
  </section>
);
