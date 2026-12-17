"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@once-ui-system/core";
import { SectionHead } from "@/components/home/SectionHead";
import styles from "./ProjectSlider.module.scss";

export interface SlideProject {
  slug: string;
  href: string;
  name: string;
  subtitle: string;
  stack: string;
  summary: string;
  image: string;
  link: string;
  year: number;
}

interface ProjectSliderProps {
  projects: SlideProject[];
  index?: string;
  label?: string;
  title?: string;
  accent?: string;
  headingLevel?: "h1" | "h2";
  showAllLink?: boolean;
  /** "grid": every project, two per row, no carousel (used on /work). */
  layout?: "slider" | "grid";
  showHead?: boolean;
}

export function ProjectSlider({
  projects,
  index = "02",
  label = "Réalisations",
  title = "Des projets qui tournent",
  accent = "en production.",
  headingLevel = "h2",
  showAllLink = true,
  layout = "slider",
  showHead = true,
}: ProjectSliderProps) {
  const isGrid = layout === "grid";
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(projects.length > 1);

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const slides = Array.from(track.children) as HTMLElement[];
    const left = track.scrollLeft;
    let current = 0;
    let best = Number.POSITIVE_INFINITY;
    slides.forEach((slide, i) => {
      const distance = Math.abs(slide.offsetLeft - track.offsetLeft - left);
      if (distance < best) {
        best = distance;
        current = i;
      }
    });
    setActive(current);
    setCanPrev(left > 4);
    setCanNext(left + track.clientWidth < track.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const goTo = (target: number) => {
    const track = trackRef.current;
    const slide = track?.children[target] as HTMLElement | undefined;
    if (!track || !slide) return;
    track.scrollTo({ left: slide.offsetLeft - track.offsetLeft, behavior: "smooth" });
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(Math.min(active + 1, projects.length - 1));
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(Math.max(active - 1, 0));
    }
  };

  return (
    <section
      id="projets"
      className={`${styles.slider} ${isGrid ? styles.gridLayout : ""}`}
      aria-roledescription={isGrid ? undefined : "carrousel"}
      aria-label={title}
    >
      {showHead && (
        <SectionHead
          index={index}
          label={label}
          title={title}
          accent={accent}
          as={headingLevel}
          action={
            isGrid ? undefined : (
              <div className={styles.controls}>
                {showAllLink && (
                  <Link href="/work" className={styles.all}>
                    Voir tous les projets
                    <span>
                      <Icon name="arrowUpRight" size="xs" />
                    </span>
                  </Link>
                )}
                <button
                  type="button"
                  className={styles.arrow}
                  aria-label="Projet précédent"
                  disabled={!canPrev}
                  onClick={() => goTo(Math.max(active - 1, 0))}
                >
                  <Icon name="arrowLeft" size="s" />
                </button>
                <button
                  type="button"
                  className={styles.arrow}
                  aria-label="Projet suivant"
                  disabled={!canNext}
                  onClick={() => goTo(Math.min(active + 1, projects.length - 1))}
                >
                  <Icon name="arrowRight" size="s" />
                </button>
              </div>
            )
          }
        />
      )}

      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: scroll container must be keyboard reachable */}
      <ul
        ref={trackRef}
        className={isGrid ? styles.grid : styles.track}
        tabIndex={isGrid ? undefined : 0}
        onKeyDown={isGrid ? undefined : onKeyDown}
      >
        {projects.map((project, i) => (
          <li
            key={project.slug}
            className={isGrid ? undefined : styles.slide}
            aria-roledescription={isGrid ? undefined : "diapositive"}
            aria-label={isGrid ? undefined : `${i + 1} sur ${projects.length} : ${project.name}`}
          >
            <article className={styles.card}>
              <Link
                href={project.href}
                className={styles.media}
                aria-label={`Étude de cas : ${project.name}`}
              >
                {project.image && (
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 90vw, 50vw"
                    priority={i < 2}
                  />
                )}
                <span className={styles.chips}>
                  {i === 0 && <span className={styles.chipAccent}>À la une</span>}
                  {project.stack && <span className={styles.chip}>{project.stack}</span>}
                </span>
                <span className={styles.open} aria-hidden="true">
                  <Icon name="arrowUpRight" size="s" />
                </span>
              </Link>
              <div className={styles.meta}>
                <div>
                  <h3 className={styles.name}>
                    <Link href={project.href}>{project.name}</Link>
                  </h3>
                  {project.subtitle && <p className={styles.subtitle}>{project.subtitle}</p>}
                </div>
                <div className={styles.side}>
                  <span className={styles.year}>{project.year}</span>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener" className={styles.site}>
                      Voir le site <Icon name="arrowUpRightFromSquare" size="xs" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>

      {!isGrid && (
        <div className={styles.progress} aria-hidden="true">
          <span
            style={{
              width: `${100 / projects.length}%`,
              transform: `translateX(${active * 100}%)`,
            }}
          />
        </div>
      )}
    </section>
  );
}
