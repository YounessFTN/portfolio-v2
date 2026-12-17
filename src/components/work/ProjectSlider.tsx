"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon, IconButton, Text } from "@once-ui-system/core";
import styles from "./ProjectSlider.module.scss";

export interface SlideProject {
  slug: string;
  href: string;
  name: string;
  subtitle: string;
  summary: string;
  image: string;
  link: string;
  year: number;
}

interface ProjectSliderProps {
  projects: SlideProject[];
  title?: string;
  eyebrow?: string;
  headingLevel?: "h1" | "h2";
}

export function ProjectSlider({
  projects,
  title = "Projets en production",
  eyebrow = "Réalisations",
  headingLevel: Heading = "h2",
}: ProjectSliderProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(projects.length > 1);

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const slides = Array.from(track.children) as HTMLElement[];
    const left = track.scrollLeft;
    let index = 0;
    let best = Number.POSITIVE_INFINITY;
    slides.forEach((slide, i) => {
      const distance = Math.abs(slide.offsetLeft - track.offsetLeft - left);
      if (distance < best) {
        best = distance;
        index = i;
      }
    });
    setActive(index);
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

  const goTo = (index: number) => {
    const track = trackRef.current;
    const slide = track?.children[index] as HTMLElement | undefined;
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
    <section id="projets" className={styles.slider} aria-roledescription="carrousel" aria-label={title}>
      <div className={styles.head}>
        <div>
          <Text as="span" variant="label-strong-s" onBackground="brand-medium">
            {eyebrow}
          </Text>
          <Heading className={styles.title}>{title}</Heading>
        </div>
        <div className={styles.controls}>
          <Text as="span" variant="label-default-s" onBackground="neutral-weak" aria-live="polite">
            {String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </Text>
          <IconButton
            icon="arrowLeft"
            variant="secondary"
            size="l"
            tooltip="Projet précédent"
            aria-label="Projet précédent"
            disabled={!canPrev}
            onClick={() => goTo(Math.max(active - 1, 0))}
          />
          <IconButton
            icon="arrowRight"
            variant="secondary"
            size="l"
            tooltip="Projet suivant"
            aria-label="Projet suivant"
            disabled={!canNext}
            onClick={() => goTo(Math.min(active + 1, projects.length - 1))}
          />
        </div>
      </div>

      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: scroll container must be keyboard reachable */}
      <ul ref={trackRef} className={styles.track} tabIndex={0} onKeyDown={onKeyDown}>
        {projects.map((project, index) => (
          <li
            key={project.slug}
            className={styles.slide}
            aria-roledescription="diapositive"
            aria-label={`${index + 1} sur ${projects.length} : ${project.name}`}
          >
            <article className={styles.card}>
              <Link href={project.href} className={styles.media} tabIndex={-1} aria-hidden="true">
                {project.image && (
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 85vw, 480px"
                    priority={index < 2}
                  />
                )}
                <span className={styles.year}>{project.year}</span>
              </Link>
              <div className={styles.body}>
                <h3 className={styles.name}>
                  <Link href={project.href}>{project.name}</Link>
                </h3>
                {project.subtitle && (
                  <Text as="p" variant="label-default-m" onBackground="neutral-strong">
                    {project.subtitle}
                  </Text>
                )}
                <Text
                  as="p"
                  variant="body-default-s"
                  onBackground="neutral-weak"
                  className={styles.summary}
                >
                  {project.summary}
                </Text>
                <div className={styles.links}>
                  <Link href={project.href} className={styles.link}>
                    Étude de cas <Icon name="arrowRight" size="xs" />
                  </Link>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener"
                      className={styles.linkMuted}
                    >
                      Voir le site <Icon name="arrowUpRightFromSquare" size="xs" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>

      <div className={styles.dots} role="tablist" aria-label="Choisir un projet">
        {projects.map((project, index) => (
          <button
            key={project.slug}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-label={project.name}
            className={index === active ? styles.dotActive : styles.dot}
            onClick={() => goTo(index)}
          />
        ))}
      </div>
    </section>
  );
}
