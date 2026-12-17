import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/utils/metadata";
import { breadcrumb, ids, webPage } from "@/resources/jsonld";
import { ContactCta } from "@/components";
import styles from "@/components/about/about.module.scss";
import { about, person, social } from "@/resources";
import { Column, Heading, Icon, Media, Row, Tag, Text } from "@once-ui-system/core";
import React from "react";
import Image from "next/image";

export async function generateMetadata() {
  return pageMetadata({ title: about.title, description: about.description, path: about.path });
}

export default function About() {
  return (
    <Column maxWidth="m">
      <JsonLd
        nodes={[
          webPage({
            type: "ProfilePage",
            path: about.path,
            name: about.title,
            description: about.description,
            extra: { mainEntity: { "@id": ids.person } },
          }),
          breadcrumb([
            { name: "Accueil", path: "/" },
            { name: about.label, path: about.path },
          ]),
        ]}
      />
      <div className={styles.layout}>
        {/* Left: who I am, stays in view while the story scrolls. */}
        <aside className={styles.profile}>
          {about.avatar.display && (
            <Image
              src={person.avatar}
              alt={person.name}
              width={480}
              height={480}
              priority
              className={styles.photo}
            />
          )}
          <span className={styles.kicker}>(—) À propos</span>
          <h1 className={styles.name}>{person.name}</h1>
          <p className={styles.role}>{person.role} · Freelance à Lyon</p>
          {person.languages && person.languages.length > 0 && (
            <ul className={styles.languages}>
              {person.languages.map((language) => (
                <li key={language}>{language}</li>
              ))}
            </ul>
          )}
          <div className={styles.links}>
            {about.calendar.display && (
              <a href={about.calendar.link} className={styles.call}>
                Réserver un appel
                <span aria-hidden="true">
                  <Icon name="arrowUpRight" size="xs" />
                </span>
              </a>
            )}
            {social
              .filter((item) => item.essential && item.link && item.name !== "Resume")
              .map((item) => (
                <a
                  key={item.name}
                  href={item.link}
                  className={styles.social}
                  aria-label={item.name}
                  {...(item.link.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  <Icon name={item.icon} size="s" />
                </a>
              ))}
          </div>
        </aside>

        {/* Right: the story, scrolls normally. */}
        <Column className={styles.content} fillWidth>
          {about.intro.display && (
            <Column
              id={about.intro.title}
              textVariant="body-default-l"
              fillWidth
              gap="m"
              marginBottom="xl"
            >
              {about.intro.description}
            </Column>
          )}

          {about.work.display && (
            <>
              <Heading as="h2" id={about.work.title} variant="display-strong-s" marginBottom="m">
                {about.work.title}
              </Heading>
              <Column fillWidth gap="l" marginBottom="40">
                {about.work.experiences.map((experience, index) => (
                  <Column key={`${experience.company}-${experience.role}-${index}`} fillWidth>
                    <Row fillWidth horizontal="between" vertical="end" marginBottom="4">
                      <Text id={experience.company} variant="heading-strong-l">
                        {experience.company}
                      </Text>
                      <Text variant="heading-default-xs" onBackground="neutral-weak">
                        {experience.timeframe}
                      </Text>
                    </Row>
                    <Text variant="body-default-s" onBackground="brand-weak" marginBottom="m">
                      {experience.role}
                    </Text>
                    <Column as="ul" gap="16">
                      {experience.achievements.map(
                        (achievement: React.ReactNode, index: number) => (
                          <Text
                            as="li"
                            variant="body-default-m"
                            key={`${experience.company}-${index}`}
                          >
                            {achievement}
                          </Text>
                        ),
                      )}
                    </Column>
                    {experience.images && experience.images.length > 0 && (
                      <Row fillWidth paddingTop="m" paddingLeft="40" gap="12" wrap>
                        {experience.images.map((image, index) => (
                          <Row
                            key={index}
                            border="neutral-medium"
                            radius="m"
                            minWidth={image.width}
                            height={image.height}
                          >
                            <Media
                              enlarge
                              radius="m"
                              sizes={image.width.toString()}
                              alt={image.alt}
                              src={image.src}
                            />
                          </Row>
                        ))}
                      </Row>
                    )}
                  </Column>
                ))}
              </Column>
            </>
          )}

          {about.studies.display && (
            <>
              <Heading as="h2" id={about.studies.title} variant="display-strong-s" marginBottom="m">
                {about.studies.title}
              </Heading>
              <Column fillWidth gap="l" marginBottom="40">
                {about.studies.institutions.map((institution, index) => (
                  <Column key={`${institution.name}-${index}`} fillWidth gap="4">
                    <Text id={institution.name} variant="heading-strong-l">
                      {institution.name}
                    </Text>
                    <Text variant="heading-default-xs" onBackground="neutral-weak">
                      {institution.description}
                    </Text>
                  </Column>
                ))}
              </Column>
            </>
          )}

          {about.technical.display && (
            <>
              <Heading
                as="h2"
                id={about.technical.title}
                variant="display-strong-s"
                marginBottom="40"
              >
                {about.technical.title}
              </Heading>
              <Column fillWidth gap="l">
                {about.technical.skills.map((skill, index) => (
                  <Column key={`${skill}-${index}`} fillWidth gap="4">
                    <Text id={skill.title} variant="heading-strong-l">
                      {skill.title}
                    </Text>
                    <Text variant="body-default-m" onBackground="neutral-weak">
                      {skill.description}
                    </Text>
                    {skill.tags && skill.tags.length > 0 && (
                      <Row wrap gap="8" paddingTop="8">
                        {skill.tags.map((tag, tagIndex) => (
                          <Tag key={`${skill.title}-${tagIndex}`} size="l" prefixIcon={tag.icon}>
                            {tag.name}
                          </Tag>
                        ))}
                      </Row>
                    )}
                    {skill.images && skill.images.length > 0 && (
                      <Row fillWidth paddingTop="m" gap="12" wrap>
                        {skill.images.map((image, index) => (
                          <Row
                            key={index}
                            border="neutral-medium"
                            radius="m"
                            minWidth={image.width}
                            height={image.height}
                          >
                            <Media
                              enlarge
                              radius="m"
                              sizes={image.width.toString()}
                              alt={image.alt}
                              src={image.src}
                            />
                          </Row>
                        ))}
                      </Row>
                    )}
                  </Column>
                ))}
              </Column>
            </>
          )}
        </Column>
      </div>
      <ContactCta title="Travaillons ensemble" />
    </Column>
  );
}
