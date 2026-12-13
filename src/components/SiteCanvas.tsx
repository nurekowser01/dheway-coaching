"use client";

import { Button } from "@/components/Button";
import { ContactForm } from "@/components/ContactForm";
import { CredentialsStrip } from "@/components/CredentialsStrip";
import { DnaJourney } from "@/components/DnaJourney";
import { Reveal } from "@/components/Reveal";
import { Eyebrow, Section } from "@/components/Section";
import { EditableImage } from "@/components/cms/EditableImage";
import { EditableText } from "@/components/cms/EditableText";
import { ListToolbar, SectionEditBadge } from "@/components/cms/ListToolbar";
import type { SiteContent } from "@/lib/site-content";
import { pillarPath, uploadAdminImage } from "@/lib/upload-image";

export type CanvasMode = "public" | "edit" | "preview";

type Props = {
  content: SiteContent;
  mode?: CanvasMode;
  onChange?: (content: SiteContent) => void;
  onStatus?: (message: string) => void;
};

function moveItem<T>(list: T[], index: number, dir: -1 | 1) {
  const next = [...list];
  const target = index + dir;
  if (target < 0 || target >= next.length) return list;
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}

export function SiteCanvas({
  content,
  mode = "public",
  onChange,
  onStatus,
}: Props) {
  const editing = mode === "edit";
  const {
    about,
    book,
    coaching,
    contact,
    hero,
    method,
    packages,
    site,
    images,
    credentials,
  } = content;

  function patch(updater: (prev: SiteContent) => SiteContent) {
    if (!onChange) return;
    onChange(updater(content));
  }

  async function replaceImage(
    file: File,
    pathname: string,
    apply: (url: string) => void,
  ) {
    try {
      const url = await uploadAdminImage(file, pathname);
      apply(url);
      onStatus?.("Image uploaded. Save to publish.");
    } catch (error) {
      onStatus?.(error instanceof Error ? error.message : "Upload failed.");
    }
  }

  return (
    <>
      <section id="top" className="relative min-h-[88vh] overflow-hidden bg-ink text-white">
        <EditableImage
          src={images.hero}
          alt="Silhouette of one person helping another climb a rocky peak at golden hour"
          fill
          priority
          zoomFrom={1.08}
          className="object-cover object-[center_30%] opacity-55"
          wrapperClassName="absolute inset-0"
          sizes="100vw"
          editing={editing}
          onReplace={(file) =>
            replaceImage(file, "site/hero.webp", (url) =>
              patch((prev) => ({
                ...prev,
                images: { ...prev.images, hero: url },
              })),
            )
          }
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />

        <div className="relative mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:justify-center md:px-8 md:pb-24 md:pt-20">
          <SectionEditBadge editing={editing} label="Hero" />
          <EditableText
            as="p"
            editing={editing}
            className="animate-fade-rise font-script text-3xl text-stone/90 md:text-4xl"
            value={hero.eyebrow}
            onChange={(eyebrow) =>
              patch((prev) => ({
                ...prev,
                hero: { ...prev.hero, eyebrow },
              }))
            }
          />
          <EditableText
            as="h1"
            editing={editing}
            className="animate-fade-rise animate-delay-1 mt-3 max-w-3xl font-display text-4xl leading-[1.05] tracking-tight md:text-6xl lg:text-7xl"
            value={hero.brand}
            onChange={(brand) =>
              patch((prev) => ({
                ...prev,
                hero: { ...prev.hero, brand },
              }))
            }
          />
          <EditableText
            as="p"
            editing={editing}
            multiline
            className="animate-fade-rise animate-delay-2 mt-5 max-w-xl text-lg leading-relaxed text-white/80 md:text-xl"
            value={hero.support}
            onChange={(support) =>
              patch((prev) => ({
                ...prev,
                hero: { ...prev.hero, support },
              }))
            }
          />
          <div className="animate-fade-rise animate-delay-3 mt-9 flex flex-wrap gap-3">
            <Button href="#contact" variant="light">
              Schedule a discovery
            </Button>
            <Button
              href="#method"
              variant="ghost"
              className="border-white/30 text-white hover:border-white/50 hover:bg-white/10"
            >
              Explore the method
            </Button>
          </div>
        </div>
      </section>

      <Section id="about" className="scroll-mt-header">
        <SectionEditBadge editing={editing} label="About · Who I Am" />
        <Reveal>
          <div className="overflow-hidden">
            <div className="float-left mb-4 mr-5 h-52 w-52 overflow-hidden rounded-full border border-sage/25 shadow-[0_18px_40px_-28px_rgba(15,28,46,0.45)] [shape-outside:circle()] md:mb-5 md:mr-7 md:h-64 md:w-64">
              <EditableImage
                src={images.headshot}
                alt="Edge Walker, coach for Dhe Way Coaching"
                width={256}
                height={256}
                className="h-full w-full object-cover object-[center_20%]"
                wrapperClassName="relative h-full w-full overflow-hidden rounded-full"
                sizes="(max-width: 768px) 208px, 256px"
                editing={editing}
                onReplace={(file) =>
                  replaceImage(file, "site/headshot.webp", (url) =>
                    patch((prev) => ({
                      ...prev,
                      images: { ...prev.images, headshot: url },
                    })),
                  )
                }
              />
            </div>
            <EditableText
              as="h2"
              editing={editing}
              className="font-display text-3xl text-ink md:text-4xl"
              value={about.whoIAm.title}
              onChange={(title) =>
                patch((prev) => ({
                  ...prev,
                  about: {
                    ...prev.about,
                    whoIAm: { ...prev.about.whoIAm, title },
                  },
                }))
              }
            />
            <div className="mt-5 space-y-4">
              {about.whoIAm.paragraphs.map((paragraph, index) => (
                <div key={`who-${index}`}>
                  <EditableText
                    as="p"
                    editing={editing}
                    multiline
                    className="text-base leading-relaxed text-muted md:text-lg"
                    value={paragraph}
                    onChange={(value) =>
                      patch((prev) => {
                        const paragraphs = [...prev.about.whoIAm.paragraphs];
                        paragraphs[index] = value;
                        return {
                          ...prev,
                          about: {
                            ...prev.about,
                            whoIAm: { ...prev.about.whoIAm, paragraphs },
                          },
                        };
                      })
                    }
                  />
                  <ListToolbar
                    editing={editing}
                    canRemove={about.whoIAm.paragraphs.length > 1}
                    canMoveUp={index > 0}
                    canMoveDown={index < about.whoIAm.paragraphs.length - 1}
                    onMoveUp={() =>
                      patch((prev) => ({
                        ...prev,
                        about: {
                          ...prev.about,
                          whoIAm: {
                            ...prev.about.whoIAm,
                            paragraphs: moveItem(
                              prev.about.whoIAm.paragraphs,
                              index,
                              -1,
                            ),
                          },
                        },
                      }))
                    }
                    onMoveDown={() =>
                      patch((prev) => ({
                        ...prev,
                        about: {
                          ...prev.about,
                          whoIAm: {
                            ...prev.about.whoIAm,
                            paragraphs: moveItem(
                              prev.about.whoIAm.paragraphs,
                              index,
                              1,
                            ),
                          },
                        },
                      }))
                    }
                    onRemove={() =>
                      patch((prev) => ({
                        ...prev,
                        about: {
                          ...prev.about,
                          whoIAm: {
                            ...prev.about.whoIAm,
                            paragraphs: prev.about.whoIAm.paragraphs.filter(
                              (_, i) => i !== index,
                            ),
                          },
                        },
                      }))
                    }
                  />
                </div>
              ))}
              <ListToolbar
                editing={editing}
                label="Add paragraph"
                onAdd={() =>
                  patch((prev) => ({
                    ...prev,
                    about: {
                      ...prev.about,
                      whoIAm: {
                        ...prev.about.whoIAm,
                        paragraphs: [
                          ...prev.about.whoIAm.paragraphs,
                          "New paragraph",
                        ],
                      },
                    },
                  }))
                }
              />
            </div>
          </div>
        </Reveal>
        <Reveal delayMs={80}>
          {editing ? (
            <div className="mt-12 space-y-3">
              <SectionEditBadge editing label="Credentials" />
              <div className="flex flex-wrap gap-2">
                {credentials.map((item, index) => (
                  <div
                    key={`cred-${index}`}
                    className="rounded border border-sage/30 bg-paper px-3 py-2"
                  >
                    <EditableText
                      as="span"
                      editing
                      className="font-display text-sm font-medium tracking-[0.02em] text-ink md:text-base"
                      value={item}
                      onChange={(value) =>
                        patch((prev) => {
                          const next = [...prev.credentials];
                          next[index] = value;
                          return { ...prev, credentials: next };
                        })
                      }
                    />
                    <ListToolbar
                      editing
                      canRemove={credentials.length > 1}
                      onRemove={() =>
                        patch((prev) => ({
                          ...prev,
                          credentials: prev.credentials.filter(
                            (_, i) => i !== index,
                          ),
                        }))
                      }
                    />
                  </div>
                ))}
              </div>
              <ListToolbar
                editing
                label="Add credential"
                onAdd={() =>
                  patch((prev) => ({
                    ...prev,
                    credentials: [...prev.credentials, "New credential"],
                  }))
                }
              />
            </div>
          ) : (
            <CredentialsStrip items={credentials} />
          )}
        </Reveal>
      </Section>

      <Section tone="stone">
        <div className="grid gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <SectionEditBadge editing={editing} label="About · Why I Do It" />
            <Reveal>
              <div className="overflow-hidden">
                <div className="float-left mb-3 mr-4 h-40 w-40 overflow-hidden rounded-full border border-sage/25 shadow-[0_18px_40px_-28px_rgba(15,28,46,0.45)] [shape-outside:circle()] md:mb-4 md:mr-5 md:h-48 md:w-48">
                  <EditableImage
                    src={images.origin}
                    alt="Place atmosphere for Edge Walker’s origin story"
                    width={192}
                    height={192}
                    className="h-full w-full object-cover"
                    wrapperClassName="relative h-full w-full overflow-hidden rounded-full"
                    sizes="(max-width: 768px) 160px, 192px"
                    editing={editing}
                    onReplace={(file) =>
                      replaceImage(file, "site/origin.webp", (url) =>
                        patch((prev) => ({
                          ...prev,
                          images: { ...prev.images, origin: url },
                        })),
                      )
                    }
                  />
                </div>
                <Eyebrow>Origin</Eyebrow>
                <EditableText
                  as="h2"
                  editing={editing}
                  className="mt-3 font-display text-3xl text-ink md:text-4xl"
                  value={about.whyIDoIt.title}
                  onChange={(title) =>
                    patch((prev) => ({
                      ...prev,
                      about: {
                        ...prev.about,
                        whyIDoIt: { ...prev.about.whyIDoIt, title },
                      },
                    }))
                  }
                />
                <div className="mt-6 space-y-5">
                  {about.whyIDoIt.paragraphs.map((paragraph, index) => (
                    <div key={`why-${index}`}>
                      <EditableText
                        as="p"
                        editing={editing}
                        multiline
                        className="text-base leading-relaxed text-muted md:text-lg"
                        value={paragraph}
                        onChange={(value) =>
                          patch((prev) => {
                            const paragraphs = [
                              ...prev.about.whyIDoIt.paragraphs,
                            ];
                            paragraphs[index] = value;
                            return {
                              ...prev,
                              about: {
                                ...prev.about,
                                whyIDoIt: {
                                  ...prev.about.whyIDoIt,
                                  paragraphs,
                                },
                              },
                            };
                          })
                        }
                      />
                      <ListToolbar
                        editing={editing}
                        canRemove={about.whyIDoIt.paragraphs.length > 1}
                        canMoveUp={index > 0}
                        canMoveDown={
                          index < about.whyIDoIt.paragraphs.length - 1
                        }
                        onMoveUp={() =>
                          patch((prev) => ({
                            ...prev,
                            about: {
                              ...prev.about,
                              whyIDoIt: {
                                ...prev.about.whyIDoIt,
                                paragraphs: moveItem(
                                  prev.about.whyIDoIt.paragraphs,
                                  index,
                                  -1,
                                ),
                              },
                            },
                          }))
                        }
                        onMoveDown={() =>
                          patch((prev) => ({
                            ...prev,
                            about: {
                              ...prev.about,
                              whyIDoIt: {
                                ...prev.about.whyIDoIt,
                                paragraphs: moveItem(
                                  prev.about.whyIDoIt.paragraphs,
                                  index,
                                  1,
                                ),
                              },
                            },
                          }))
                        }
                        onRemove={() =>
                          patch((prev) => ({
                            ...prev,
                            about: {
                              ...prev.about,
                              whyIDoIt: {
                                ...prev.about.whyIDoIt,
                                paragraphs:
                                  prev.about.whyIDoIt.paragraphs.filter(
                                    (_, i) => i !== index,
                                  ),
                              },
                            },
                          }))
                        }
                      />
                    </div>
                  ))}
                  <ListToolbar
                    editing={editing}
                    label="Add paragraph"
                    onAdd={() =>
                      patch((prev) => ({
                        ...prev,
                        about: {
                          ...prev.about,
                          whyIDoIt: {
                            ...prev.about.whyIDoIt,
                            paragraphs: [
                              ...prev.about.whyIDoIt.paragraphs,
                              "New paragraph",
                            ],
                          },
                        },
                      }))
                    }
                  />
                </div>
              </div>
            </Reveal>
          </div>
          <div>
            <SectionEditBadge editing={editing} label="About · Work With Me" />
            <Reveal>
              <Eyebrow>Commitment</Eyebrow>
              <EditableText
                as="h2"
                editing={editing}
                className="mt-3 font-display text-3xl text-ink md:text-4xl"
                value={about.workWithMe.title}
                onChange={(title) =>
                  patch((prev) => ({
                    ...prev,
                    about: {
                      ...prev.about,
                      workWithMe: { ...prev.about.workWithMe, title },
                    },
                  }))
                }
              />
            </Reveal>
            <div className="mt-8 space-y-5">
              {about.workWithMe.paragraphs.map((paragraph, index) => (
                <div key={`work-${index}`}>
                  <EditableText
                    as="p"
                    editing={editing}
                    multiline
                    className="text-base leading-relaxed text-muted md:text-lg"
                    value={paragraph}
                    onChange={(value) =>
                      patch((prev) => {
                        const paragraphs = [
                          ...prev.about.workWithMe.paragraphs,
                        ];
                        paragraphs[index] = value;
                        return {
                          ...prev,
                          about: {
                            ...prev.about,
                            workWithMe: {
                              ...prev.about.workWithMe,
                              paragraphs,
                            },
                          },
                        };
                      })
                    }
                  />
                  <ListToolbar
                    editing={editing}
                    canRemove={about.workWithMe.paragraphs.length > 1}
                    canMoveUp={index > 0}
                    canMoveDown={
                      index < about.workWithMe.paragraphs.length - 1
                    }
                    onMoveUp={() =>
                      patch((prev) => ({
                        ...prev,
                        about: {
                          ...prev.about,
                          workWithMe: {
                            ...prev.about.workWithMe,
                            paragraphs: moveItem(
                              prev.about.workWithMe.paragraphs,
                              index,
                              -1,
                            ),
                          },
                        },
                      }))
                    }
                    onMoveDown={() =>
                      patch((prev) => ({
                        ...prev,
                        about: {
                          ...prev.about,
                          workWithMe: {
                            ...prev.about.workWithMe,
                            paragraphs: moveItem(
                              prev.about.workWithMe.paragraphs,
                              index,
                              1,
                            ),
                          },
                        },
                      }))
                    }
                    onRemove={() =>
                      patch((prev) => ({
                        ...prev,
                        about: {
                          ...prev.about,
                          workWithMe: {
                            ...prev.about.workWithMe,
                            paragraphs: prev.about.workWithMe.paragraphs.filter(
                              (_, i) => i !== index,
                            ),
                          },
                        },
                      }))
                    }
                  />
                </div>
              ))}
              <ListToolbar
                editing={editing}
                label="Add paragraph"
                onAdd={() =>
                  patch((prev) => ({
                    ...prev,
                    about: {
                      ...prev.about,
                      workWithMe: {
                        ...prev.about.workWithMe,
                        paragraphs: [
                          ...prev.about.workWithMe.paragraphs,
                          "New paragraph",
                        ],
                      },
                    },
                  }))
                }
              />
              <div className="pt-2">
                <Button href="#contact" variant="secondary">
                  Start a conversation
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section id="method" className="scroll-mt-header">
        <SectionEditBadge editing={editing} label="Method" />
        <Reveal>
          <Eyebrow>Dhe Way®</Eyebrow>
          <h2 className="mt-3 max-w-5xl font-display text-3xl text-ink md:text-4xl">
            The method
          </h2>
          <EditableText
            as="p"
            editing={editing}
            multiline
            className="mt-4 max-w-5xl text-muted"
            value={method.intro}
            onChange={(intro) =>
              patch((prev) => ({
                ...prev,
                method: { ...prev.method, intro },
              }))
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <Reveal>
            <Eyebrow>Practice</Eyebrow>
            <EditableText
              as="h3"
              editing={editing}
              className="mt-3 font-display text-2xl text-ink md:text-3xl"
              value={method.whatIDo.title}
              onChange={(title) =>
                patch((prev) => ({
                  ...prev,
                  method: {
                    ...prev.method,
                    whatIDo: { ...prev.method.whatIDo, title },
                  },
                }))
              }
            />
            <EditableText
              as="p"
              editing={editing}
              multiline
              className="mt-5 text-base leading-relaxed text-muted md:text-lg"
              value={method.whatIDo.body}
              onChange={(body) =>
                patch((prev) => ({
                  ...prev,
                  method: {
                    ...prev.method,
                    whatIDo: { ...prev.method.whatIDo, body },
                  },
                }))
              }
            />
            <EditableText
              as="p"
              editing={editing}
              multiline
              className="mt-4 text-base leading-relaxed text-muted md:text-lg"
              value={method.whatIDo.disciplines}
              onChange={(disciplines) =>
                patch((prev) => ({
                  ...prev,
                  method: {
                    ...prev.method,
                    whatIDo: { ...prev.method.whatIDo, disciplines },
                  },
                }))
              }
            />
          </Reveal>
          <Reveal delayMs={100}>
            <Eyebrow>DNA</Eyebrow>
            <EditableText
              as="h3"
              editing={editing}
              className="mt-3 font-display text-2xl text-ink md:text-3xl"
              value={method.howIDoIt.title}
              onChange={(title) =>
                patch((prev) => ({
                  ...prev,
                  method: {
                    ...prev.method,
                    howIDoIt: { ...prev.method.howIDoIt, title },
                  },
                }))
              }
            />
            <EditableText
              as="p"
              editing={editing}
              multiline
              className="mt-5 text-base leading-relaxed text-muted md:text-lg"
              value={method.howIDoIt.intro}
              onChange={(intro) =>
                patch((prev) => ({
                  ...prev,
                  method: {
                    ...prev.method,
                    howIDoIt: { ...prev.method.howIDoIt, intro },
                  },
                }))
              }
            />
          </Reveal>
        </div>

        {editing ? (
          <div className="mt-10 space-y-4">
            <SectionEditBadge editing label="DNA items" />
            {method.howIDoIt.dna.map((item, index) => (
              <div
                key={`dna-${index}`}
                className="flex gap-4 border border-ink/10 bg-paper p-4"
              >
                <EditableImage
                  src={item.image}
                  alt=""
                  width={96}
                  height={96}
                  className="h-full w-full object-cover"
                  wrapperClassName="relative h-24 w-24 shrink-0 overflow-hidden rounded-full"
                  editing
                  onReplace={(file) =>
                    replaceImage(file, `site/dna-${index + 1}.webp`, (url) =>
                      patch((prev) => {
                        const dna = [...prev.method.howIDoIt.dna];
                        dna[index] = { ...dna[index], image: url };
                        return {
                          ...prev,
                          method: {
                            ...prev.method,
                            howIDoIt: { ...prev.method.howIDoIt, dna },
                          },
                        };
                      }),
                    )
                  }
                />
                <div className="min-w-0 flex-1">
                  <EditableText
                    as="h3"
                    editing
                    className="font-display text-xl text-ink"
                    value={item.title}
                    onChange={(title) =>
                      patch((prev) => {
                        const dna = [...prev.method.howIDoIt.dna];
                        dna[index] = { ...dna[index], title };
                        return {
                          ...prev,
                          method: {
                            ...prev.method,
                            howIDoIt: { ...prev.method.howIDoIt, dna },
                          },
                        };
                      })
                    }
                  />
                  <EditableText
                    as="p"
                    editing
                    multiline
                    className="mt-2 text-muted"
                    value={item.detail}
                    onChange={(detail) =>
                      patch((prev) => {
                        const dna = [...prev.method.howIDoIt.dna];
                        dna[index] = { ...dna[index], detail };
                        return {
                          ...prev,
                          method: {
                            ...prev.method,
                            howIDoIt: { ...prev.method.howIDoIt, dna },
                          },
                        };
                      })
                    }
                  />
                  <ListToolbar
                    editing
                    canRemove={method.howIDoIt.dna.length > 1}
                    canMoveUp={index > 0}
                    canMoveDown={index < method.howIDoIt.dna.length - 1}
                    onMoveUp={() =>
                      patch((prev) => ({
                        ...prev,
                        method: {
                          ...prev.method,
                          howIDoIt: {
                            ...prev.method.howIDoIt,
                            dna: moveItem(prev.method.howIDoIt.dna, index, -1),
                          },
                        },
                      }))
                    }
                    onMoveDown={() =>
                      patch((prev) => ({
                        ...prev,
                        method: {
                          ...prev.method,
                          howIDoIt: {
                            ...prev.method.howIDoIt,
                            dna: moveItem(prev.method.howIDoIt.dna, index, 1),
                          },
                        },
                      }))
                    }
                    onRemove={() =>
                      patch((prev) => ({
                        ...prev,
                        method: {
                          ...prev.method,
                          howIDoIt: {
                            ...prev.method.howIDoIt,
                            dna: prev.method.howIDoIt.dna.filter(
                              (_, i) => i !== index,
                            ),
                          },
                        },
                      }))
                    }
                  />
                </div>
              </div>
            ))}
            <ListToolbar
              editing
              label="Add DNA item"
              onAdd={() =>
                patch((prev) => ({
                  ...prev,
                  method: {
                    ...prev.method,
                    howIDoIt: {
                      ...prev.method.howIDoIt,
                      dna: [
                        ...prev.method.howIDoIt.dna,
                        {
                          title: "New DNA",
                          detail: "Describe this element.",
                          image: "/images/dna/research.jpg",
                        },
                      ],
                    },
                  },
                }))
              }
            />
          </div>
        ) : (
          <DnaJourney items={method.howIDoIt.dna} />
        )}
      </Section>

      <Section tone="stone">
        <SectionEditBadge editing={editing} label="Living Best Life" />
        <div className="grid gap-10 lg:grid-cols-2 lg:items-stretch lg:gap-14">
          <div>
            <Reveal>
              <EditableText
                as="p"
                editing={editing}
                className="text-xs font-semibold tracking-[0.22em] text-sage uppercase"
                value={method.livingBestLife.eyebrow}
                onChange={(eyebrow) =>
                  patch((prev) => ({
                    ...prev,
                    method: {
                      ...prev.method,
                      livingBestLife: {
                        ...prev.method.livingBestLife,
                        eyebrow,
                      },
                    },
                  }))
                }
              />
              <EditableText
                as="h2"
                editing={editing}
                className="mt-3 font-display text-3xl text-ink md:text-4xl"
                value={method.livingBestLife.title}
                onChange={(title) =>
                  patch((prev) => ({
                    ...prev,
                    method: {
                      ...prev.method,
                      livingBestLife: {
                        ...prev.method.livingBestLife,
                        title,
                      },
                    },
                  }))
                }
              />
              <EditableText
                as="p"
                editing={editing}
                multiline
                className="mt-5 text-base leading-relaxed text-muted md:text-lg"
                value={method.livingBestLife.intro}
                onChange={(intro) =>
                  patch((prev) => ({
                    ...prev,
                    method: {
                      ...prev.method,
                      livingBestLife: {
                        ...prev.method.livingBestLife,
                        intro,
                      },
                    },
                  }))
                }
              />
            </Reveal>
            <Reveal>
              <EditableText
                as="p"
                editing={editing}
                multiline
                className="mt-6 text-base leading-relaxed text-muted"
                value={method.livingBestLife.framing}
                onChange={(framing) =>
                  patch((prev) => ({
                    ...prev,
                    method: {
                      ...prev.method,
                      livingBestLife: {
                        ...prev.method.livingBestLife,
                        framing,
                      },
                    },
                  }))
                }
              />
              <EditableText
                as="p"
                editing={editing}
                multiline
                className="mt-4 text-base leading-relaxed text-muted"
                value={method.livingBestLife.certification}
                onChange={(certification) =>
                  patch((prev) => ({
                    ...prev,
                    method: {
                      ...prev.method,
                      livingBestLife: {
                        ...prev.method.livingBestLife,
                        certification,
                      },
                    },
                  }))
                }
              />
            </Reveal>
          </div>
          <div className="grid min-h-0 grid-cols-2 grid-rows-3 gap-3 lg:h-0 lg:min-h-full">
            {method.livingBestLife.areas.map((area, index) => (
              <div key={`area-${index}`} className="flex min-h-0 flex-col">
                <div className="relative min-h-0 flex-1 overflow-hidden rounded-2xl bg-ink/5 aspect-square shadow-[0_12px_28px_-22px_rgba(15,28,46,0.45)] lg:aspect-auto">
                  <EditableImage
                    src={area.image}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 45vw, 220px"
                    className="object-cover"
                    wrapperClassName="absolute inset-0"
                    editing={editing}
                    onReplace={(file) =>
                      replaceImage(
                        file,
                        `site/area-${index + 1}.webp`,
                        (url) =>
                          patch((prev) => {
                            const areas = [
                              ...prev.method.livingBestLife.areas,
                            ];
                            areas[index] = {
                              ...areas[index],
                              image: url,
                            };
                            return {
                              ...prev,
                              method: {
                                ...prev.method,
                                livingBestLife: {
                                  ...prev.method.livingBestLife,
                                  areas,
                                },
                              },
                            };
                          }),
                      )
                    }
                  />
                  <div className="pointer-events-none absolute inset-x-0 top-0 z-20 bg-gradient-to-b from-ink/75 via-ink/35 to-transparent px-2.5 pb-10 pt-2.5">
                    <EditableText
                      as="p"
                      editing={editing}
                      className="pointer-events-auto text-right font-display text-sm leading-snug text-stone md:text-base"
                      value={area.title}
                      onChange={(title) =>
                        patch((prev) => {
                          const areas = [
                            ...prev.method.livingBestLife.areas,
                          ];
                          areas[index] = { ...areas[index], title };
                          return {
                            ...prev,
                            method: {
                              ...prev.method,
                              livingBestLife: {
                                ...prev.method.livingBestLife,
                                areas,
                              },
                            },
                          };
                        })
                      }
                    />
                  </div>
                </div>
                <ListToolbar
                  editing={editing}
                  canRemove
                  canMoveUp={index > 0}
                  canMoveDown={
                    index < method.livingBestLife.areas.length - 1
                  }
                  onMoveUp={() =>
                    patch((prev) => ({
                      ...prev,
                      method: {
                        ...prev.method,
                        livingBestLife: {
                          ...prev.method.livingBestLife,
                          areas: moveItem(
                            prev.method.livingBestLife.areas,
                            index,
                            -1,
                          ),
                        },
                      },
                    }))
                  }
                  onMoveDown={() =>
                    patch((prev) => ({
                      ...prev,
                      method: {
                        ...prev.method,
                        livingBestLife: {
                          ...prev.method.livingBestLife,
                          areas: moveItem(
                            prev.method.livingBestLife.areas,
                            index,
                            1,
                          ),
                        },
                      },
                    }))
                  }
                  onRemove={() =>
                    patch((prev) => ({
                      ...prev,
                      method: {
                        ...prev.method,
                        livingBestLife: {
                          ...prev.method.livingBestLife,
                          areas: prev.method.livingBestLife.areas.filter(
                            (_, i) => i !== index,
                          ),
                        },
                      },
                    }))
                  }
                />
              </div>
            ))}
            <ListToolbar
              editing={editing}
              label="Add area"
              onAdd={() =>
                patch((prev) => ({
                  ...prev,
                  method: {
                    ...prev.method,
                    livingBestLife: {
                      ...prev.method.livingBestLife,
                      areas: [
                        ...prev.method.livingBestLife.areas,
                        {
                          title: "New area",
                          image: "/images/areas/relationships.jpg",
                        },
                      ],
                    },
                  },
                }))
              }
            />
          </div>
        </div>
      </Section>

      <Section>
        <SectionEditBadge editing={editing} label="System Explained" />
        <div className="grid items-end gap-8 md:grid-cols-[1fr_minmax(280px,360px)] md:gap-12 lg:grid-cols-[1fr_minmax(320px,420px)]">
          <Reveal>
            <Eyebrow>Framework</Eyebrow>
            <EditableText
              as="h2"
              editing={editing}
              className="mt-3 font-display text-3xl text-ink md:text-4xl"
              value={method.system.title}
              onChange={(title) =>
                patch((prev) => ({
                  ...prev,
                  method: {
                    ...prev.method,
                    system: { ...prev.method.system, title },
                  },
                }))
              }
            />
            <EditableText
              as="p"
              editing={editing}
              multiline
              className="mt-5 max-w-3xl text-base leading-relaxed text-muted md:text-lg"
              value={method.system.intro}
              onChange={(intro) =>
                patch((prev) => ({
                  ...prev,
                  method: {
                    ...prev.method,
                    system: { ...prev.method.system, intro },
                  },
                }))
              }
            />
          </Reveal>
          <Reveal>
            <EditableImage
              src={images.desert}
              alt="Desert sunset silhouette"
              fill
              className="object-cover"
              wrapperClassName="relative hidden aspect-[4/3] w-full overflow-hidden rounded-sm md:block"
              sizes="(max-width: 1024px) 360px, 420px"
              editing={editing}
              onReplace={(file) =>
                replaceImage(file, "site/desert.webp", (url) =>
                  patch((prev) => ({
                    ...prev,
                    images: { ...prev.images, desert: url },
                  })),
                )
              }
            />
          </Reveal>
        </div>

        <div className="mt-12 space-y-8">
          {method.system.pillars.map((pillar, index) => {
            const imageOnLeft = index % 2 === 0;
            return (
              <article
                key={`pillar-${index}`}
                className="border-t border-ink/10 pt-8"
              >
                <div className="overflow-hidden">
                  <div
                    className={`mb-3 h-32 w-32 overflow-hidden rounded-full [shape-outside:circle()] md:h-40 md:w-40 ${
                      imageOnLeft
                        ? "float-left mr-5"
                        : "float-right ml-5"
                    }`}
                  >
                    <EditableImage
                      src={pillar.image}
                      alt={pillar.alt}
                      width={160}
                      height={160}
                      className="h-full w-full object-cover"
                      wrapperClassName="relative h-full w-full overflow-hidden rounded-full"
                      editing={editing}
                      onReplace={(file) =>
                        replaceImage(
                          file,
                          pillarPath(pillar.name, index),
                          (url) =>
                            patch((prev) => {
                              const pillars = [
                                ...prev.method.system.pillars,
                              ];
                              pillars[index] = {
                                ...pillars[index],
                                image: url,
                              };
                              return {
                                ...prev,
                                method: {
                                  ...prev.method,
                                  system: {
                                    ...prev.method.system,
                                    pillars,
                                  },
                                },
                              };
                            }),
                        )
                      }
                    />
                  </div>
                  <p
                    className={`text-xs tracking-[0.2em] text-sage uppercase ${
                      imageOnLeft ? "text-left" : "text-right"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <EditableText
                    as="h3"
                    editing={editing}
                    className={`mt-2 font-display text-2xl text-ink ${
                      imageOnLeft ? "text-left" : "text-right"
                    }`}
                    value={pillar.name}
                    onChange={(name) =>
                      patch((prev) => {
                        const pillars = [...prev.method.system.pillars];
                        pillars[index] = { ...pillars[index], name };
                        return {
                          ...prev,
                          method: {
                            ...prev.method,
                            system: { ...prev.method.system, pillars },
                          },
                        };
                      })
                    }
                  />
                  {editing ? (
                    <EditableText
                      as="p"
                      editing
                      className={`mt-1 text-xs text-muted ${
                        imageOnLeft ? "text-left" : "text-right"
                      }`}
                      value={pillar.alt}
                      onChange={(alt) =>
                        patch((prev) => {
                          const pillars = [...prev.method.system.pillars];
                          pillars[index] = { ...pillars[index], alt };
                          return {
                            ...prev,
                            method: {
                              ...prev.method,
                              system: {
                                ...prev.method.system,
                                pillars,
                              },
                            },
                          };
                        })
                      }
                    />
                  ) : null}
                  <EditableText
                    as="p"
                    editing={editing}
                    multiline
                    className="mt-3 text-base leading-relaxed text-muted md:text-lg"
                    value={pillar.body}
                    onChange={(body) =>
                      patch((prev) => {
                        const pillars = [...prev.method.system.pillars];
                        pillars[index] = { ...pillars[index], body };
                        return {
                          ...prev,
                          method: {
                            ...prev.method,
                            system: { ...prev.method.system, pillars },
                          },
                        };
                      })
                    }
                  />
                </div>
                <ListToolbar
                  editing={editing}
                  canRemove={method.system.pillars.length > 1}
                  canMoveUp={index > 0}
                  canMoveDown={index < method.system.pillars.length - 1}
                  onMoveUp={() =>
                    patch((prev) => ({
                      ...prev,
                      method: {
                        ...prev.method,
                        system: {
                          ...prev.method.system,
                          pillars: moveItem(
                            prev.method.system.pillars,
                            index,
                            -1,
                          ),
                        },
                      },
                    }))
                  }
                  onMoveDown={() =>
                    patch((prev) => ({
                      ...prev,
                      method: {
                        ...prev.method,
                        system: {
                          ...prev.method.system,
                          pillars: moveItem(
                            prev.method.system.pillars,
                            index,
                            1,
                          ),
                        },
                      },
                    }))
                  }
                  onRemove={() =>
                    patch((prev) => ({
                      ...prev,
                      method: {
                        ...prev.method,
                        system: {
                          ...prev.method.system,
                          pillars: prev.method.system.pillars.filter(
                            (_, i) => i !== index,
                          ),
                        },
                      },
                    }))
                  }
                />
              </article>
            );
          })}
          <ListToolbar
            editing={editing}
            label="Add pillar"
            onAdd={() =>
              patch((prev) => ({
                ...prev,
                method: {
                  ...prev.method,
                  system: {
                    ...prev.method.system,
                    pillars: [
                      ...prev.method.system.pillars,
                      {
                        name: "New pillar",
                        image: "/images/pillars/dreams.jpg",
                        alt: "New pillar image",
                        body: "Describe this pillar.",
                      },
                    ],
                  },
                },
              }))
            }
          />
        </div>

        <div className="mt-12">
          <Button href="#coaching" variant="secondary">
            Explore coaching
          </Button>
        </div>
      </Section>

      <Section id="coaching" className="scroll-mt-header" tone="stone">
        <SectionEditBadge editing={editing} label="Individual coaching" />
        <Reveal>
          <EditableText
            as="p"
            editing={editing}
            className="text-xs font-semibold tracking-[0.22em] text-sage uppercase"
            value={coaching.individual.label}
            onChange={(label) =>
              patch((prev) => ({
                ...prev,
                coaching: {
                  ...prev.coaching,
                  individual: { ...prev.coaching.individual, label },
                },
              }))
            }
          />
          <EditableText
            as="h2"
            editing={editing}
            className="mt-3 font-display text-3xl text-ink md:text-4xl"
            value={coaching.individual.title}
            onChange={(title) =>
              patch((prev) => ({
                ...prev,
                coaching: {
                  ...prev.coaching,
                  individual: { ...prev.coaching.individual, title },
                },
              }))
            }
          />
          <EditableText
            as="p"
            editing={editing}
            multiline
            className="mt-5 text-base leading-relaxed text-muted md:text-lg"
            value={coaching.individual.body}
            onChange={(body) =>
              patch((prev) => ({
                ...prev,
                coaching: {
                  ...prev.coaching,
                  individual: { ...prev.coaching.individual, body },
                },
              }))
            }
          />
          <EditableText
            as="p"
            editing={editing}
            multiline
            className="mt-3 text-sm text-muted"
            value={coaching.individual.promoNote}
            onChange={(promoNote) =>
              patch((prev) => ({
                ...prev,
                coaching: {
                  ...prev.coaching,
                  individual: { ...prev.coaching.individual, promoNote },
                },
              }))
            }
          />
          <EditableText
            as="p"
            editing={editing}
            multiline
            className="mt-4 text-base leading-relaxed text-muted"
            value={coaching.individual.extra}
            onChange={(extra) =>
              patch((prev) => ({
                ...prev,
                coaching: {
                  ...prev.coaching,
                  individual: { ...prev.coaching.individual, extra },
                },
              }))
            }
          />
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {packages.map((pkg, index) => (
            <div
              key={`pkg-${index}`}
              className="flex h-full flex-col rounded-xl border border-ink/10 bg-white p-6 shadow-[0_24px_60px_-42px_rgba(15,28,46,0.4)]"
            >
              <EditableText
                as="p"
                editing={editing}
                className="text-xs tracking-[0.18em] text-sage uppercase"
                value={`${pkg.sessions} sessions`}
                onChange={(value) => {
                  const sessions = Number.parseInt(value, 10);
                  if (!Number.isFinite(sessions)) return;
                  patch((prev) => {
                    const next = [...prev.packages];
                    next[index] = { ...next[index], sessions };
                    return { ...prev, packages: next };
                  });
                }}
              />
              <EditableText
                as="p"
                editing={editing}
                className="mt-3 font-display text-4xl text-ink"
                value={pkg.price}
                onChange={(price) =>
                  patch((prev) => {
                    const next = [...prev.packages];
                    next[index] = { ...next[index], price };
                    return { ...prev, packages: next };
                  })
                }
              />
              <EditableText
                as="p"
                editing={editing}
                className="mt-2 text-sm text-muted"
                value={pkg.framing}
                onChange={(framing) =>
                  patch((prev) => {
                    const next = [...prev.packages];
                    next[index] = { ...next[index], framing };
                    return { ...prev, packages: next };
                  })
                }
              />
              <ul className="mt-5 space-y-2 text-sm text-charcoal">
                <li>
                  <EditableText
                    as="span"
                    editing={editing}
                    value={pkg.perSession}
                    onChange={(perSession) =>
                      patch((prev) => {
                        const next = [...prev.packages];
                        next[index] = { ...next[index], perSession };
                        return { ...prev, packages: next };
                      })
                    }
                  />
                </li>
                <li>
                  <EditableText
                    as="span"
                    editing={editing}
                    value={pkg.savings}
                    onChange={(savings) =>
                      patch((prev) => {
                        const next = [...prev.packages];
                        next[index] = { ...next[index], savings };
                        return { ...prev, packages: next };
                      })
                    }
                  />
                </li>
              </ul>
              {editing ? (
                <EditableText
                  as="p"
                  editing
                  className="mt-3 break-all text-xs text-muted"
                  value={pkg.stripe}
                  onChange={(stripe) =>
                    patch((prev) => {
                      const next = [...prev.packages];
                      next[index] = { ...next[index], stripe };
                      return { ...prev, packages: next };
                    })
                  }
                />
              ) : null}
              <div className="mt-auto pt-6">
                <Button
                  href={pkg.stripe}
                  variant={index === 1 ? "secondary" : "primary"}
                  external
                  className="w-full"
                >
                  Purchase {pkg.sessions} sessions
                </Button>
              </div>
              <ListToolbar
                editing={editing}
                canRemove={packages.length > 1}
                canMoveUp={index > 0}
                canMoveDown={index < packages.length - 1}
                onMoveUp={() =>
                  patch((prev) => ({
                    ...prev,
                    packages: moveItem(prev.packages, index, -1),
                  }))
                }
                onMoveDown={() =>
                  patch((prev) => ({
                    ...prev,
                    packages: moveItem(prev.packages, index, 1),
                  }))
                }
                onRemove={() =>
                  patch((prev) => ({
                    ...prev,
                    packages: prev.packages.filter((_, i) => i !== index),
                  }))
                }
              />
            </div>
          ))}
        </div>
        <ListToolbar
          editing={editing}
          label="Add package"
          onAdd={() =>
            patch((prev) => ({
              ...prev,
              packages: [
                ...prev.packages,
                {
                  sessions: 10,
                  price: "$0",
                  framing: "New package",
                  perSession: "$0 per session",
                  savings: "Savings note",
                  stripe: "https://buy.stripe.com/",
                },
              ],
            }))
          }
        />
      </Section>

      <Section>
        <SectionEditBadge editing={editing} label="Executive coaching" />
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <Reveal>
              <EditableText
                as="p"
                editing={editing}
                className="text-xs font-semibold tracking-[0.22em] text-sage uppercase"
                value={coaching.executive.label}
                onChange={(label) =>
                  patch((prev) => ({
                    ...prev,
                    coaching: {
                      ...prev.coaching,
                      executive: { ...prev.coaching.executive, label },
                    },
                  }))
                }
              />
              <h2 className="mt-3 font-display text-3xl text-ink md:text-4xl">
                Executive coaching for companies
              </h2>
              <EditableText
                as="p"
                editing={editing}
                multiline
                className="mt-5 text-base leading-relaxed text-muted md:text-lg"
                value={coaching.executive.body}
                onChange={(body) =>
                  patch((prev) => ({
                    ...prev,
                    coaching: {
                      ...prev.coaching,
                      executive: { ...prev.coaching.executive, body },
                    },
                  }))
                }
              />
            </Reveal>
            <ul className="mt-8 space-y-4">
              {coaching.executive.points.map((point, index) => (
                <li key={`exec-${index}`}>
                  <div className="border-l-2 border-sage pl-4">
                    <EditableText
                      as="p"
                      editing={editing}
                      multiline
                      className="text-base leading-relaxed text-muted"
                      value={point}
                      onChange={(value) =>
                        patch((prev) => {
                          const points = [...prev.coaching.executive.points];
                          points[index] = value;
                          return {
                            ...prev,
                            coaching: {
                              ...prev.coaching,
                              executive: {
                                ...prev.coaching.executive,
                                points,
                              },
                            },
                          };
                        })
                      }
                    />
                  </div>
                  <ListToolbar
                    editing={editing}
                    canRemove={coaching.executive.points.length > 1}
                    canMoveUp={index > 0}
                    canMoveDown={
                      index < coaching.executive.points.length - 1
                    }
                    onMoveUp={() =>
                      patch((prev) => ({
                        ...prev,
                        coaching: {
                          ...prev.coaching,
                          executive: {
                            ...prev.coaching.executive,
                            points: moveItem(
                              prev.coaching.executive.points,
                              index,
                              -1,
                            ),
                          },
                        },
                      }))
                    }
                    onMoveDown={() =>
                      patch((prev) => ({
                        ...prev,
                        coaching: {
                          ...prev.coaching,
                          executive: {
                            ...prev.coaching.executive,
                            points: moveItem(
                              prev.coaching.executive.points,
                              index,
                              1,
                            ),
                          },
                        },
                      }))
                    }
                    onRemove={() =>
                      patch((prev) => ({
                        ...prev,
                        coaching: {
                          ...prev.coaching,
                          executive: {
                            ...prev.coaching.executive,
                            points: prev.coaching.executive.points.filter(
                              (_, i) => i !== index,
                            ),
                          },
                        },
                      }))
                    }
                  />
                </li>
              ))}
            </ul>
            <ListToolbar
              editing={editing}
              label="Add point"
              onAdd={() =>
                patch((prev) => ({
                  ...prev,
                  coaching: {
                    ...prev.coaching,
                    executive: {
                      ...prev.coaching.executive,
                      points: [
                        ...prev.coaching.executive.points,
                        "New executive coaching point",
                      ],
                    },
                  },
                }))
              }
            />
            <div className="mt-10">
              <Button href="#contact" variant="secondary">
                Request a quote
              </Button>
            </div>
          </div>
          <Reveal delayMs={100}>
            <EditableImage
              src={images.executive}
              alt="Executive coaching conversation in natural light"
              fill
              className="object-cover"
              wrapperClassName="relative aspect-[4/5] rounded-sm md:aspect-[4/5]"
              sizes="(max-width: 768px) 100vw, 50vw"
              editing={editing}
              onReplace={(file) =>
                replaceImage(file, "site/executive.webp", (url) =>
                  patch((prev) => ({
                    ...prev,
                    images: { ...prev.images, executive: url },
                  })),
                )
              }
            />
          </Reveal>
        </div>
      </Section>

      <Section tone="stone">
        <SectionEditBadge editing={editing} label="Session expect" />
        <div className="grid items-center gap-10 md:grid-cols-2">
          <Reveal>
            <EditableImage
              src={images.session}
              alt="Mentorship climb silhouette at sunset"
              fill
              className="object-cover"
              wrapperClassName="relative aspect-[5/4] rounded-sm"
              sizes="(max-width: 768px) 100vw, 50vw"
              editing={editing}
              onReplace={(file) =>
                replaceImage(file, "site/session.webp", (url) =>
                  patch((prev) => ({
                    ...prev,
                    images: { ...prev.images, session: url },
                  })),
                )
              }
            />
          </Reveal>
          <Reveal delayMs={100}>
            <EditableText
              as="p"
              editing={editing}
              className="text-xs font-semibold tracking-[0.22em] text-sage uppercase"
              value={coaching.sessionExpect.eyebrow}
              onChange={(eyebrow) =>
                patch((prev) => ({
                  ...prev,
                  coaching: {
                    ...prev.coaching,
                    sessionExpect: {
                      ...prev.coaching.sessionExpect,
                      eyebrow,
                    },
                  },
                }))
              }
            />
            <EditableText
              as="h2"
              editing={editing}
              className="mt-3 font-display text-3xl text-ink"
              value={coaching.sessionExpect.title}
              onChange={(title) =>
                patch((prev) => ({
                  ...prev,
                  coaching: {
                    ...prev.coaching,
                    sessionExpect: {
                      ...prev.coaching.sessionExpect,
                      title,
                    },
                  },
                }))
              }
            />
            <EditableText
              as="p"
              editing={editing}
              multiline
              className="mt-5 text-base leading-relaxed text-muted md:text-lg"
              value={coaching.sessionExpect.body}
              onChange={(body) =>
                patch((prev) => ({
                  ...prev,
                  coaching: {
                    ...prev.coaching,
                    sessionExpect: {
                      ...prev.coaching.sessionExpect,
                      body,
                    },
                  },
                }))
              }
            />
          </Reveal>
        </div>
      </Section>

      <Section tone="ink">
        <SectionEditBadge editing={editing} label="Discovery CTA" />
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <EditableText
              as="h2"
              editing={editing}
              className="font-display text-3xl md:text-4xl"
              value={coaching.discovery.title}
              onChange={(title) =>
                patch((prev) => ({
                  ...prev,
                  coaching: {
                    ...prev.coaching,
                    discovery: { ...prev.coaching.discovery, title },
                  },
                }))
              }
            />
            <EditableText
              as="p"
              editing={editing}
              multiline
              className="mt-4 text-white/70"
              value={coaching.discovery.body}
              onChange={(body) =>
                patch((prev) => ({
                  ...prev,
                  coaching: {
                    ...prev.coaching,
                    discovery: { ...prev.coaching.discovery, body },
                  },
                }))
              }
            />
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button href={site.scheduleUrl} variant="light" external>
                Email to schedule
              </Button>
              <Button
                href="#contact"
                variant="ghost"
                className="border-white/25 text-white hover:bg-white/10"
              >
                Contact form
              </Button>
            </div>
          </div>
        </Reveal>
      </Section>

      <Section id="book" className="scroll-mt-header">
        <SectionEditBadge editing={editing} label="Book" />
        <div className="grid items-center gap-10 md:grid-cols-[minmax(320px,380px)_1fr] md:gap-16 lg:grid-cols-[minmax(360px,440px)_1fr]">
          <Reveal>
            <EditableImage
              src={images.bookCover}
              alt="Competent Leaders book cover"
              fill
              className="object-cover"
              wrapperClassName="relative mx-auto aspect-[384/495] w-full max-w-[320px] rounded-sm shadow-[0_30px_70px_-35px_rgba(15,28,46,0.55)] md:max-w-none"
              sizes="(max-width: 768px) 320px, 440px"
              editing={editing}
              onReplace={(file) =>
                replaceImage(file, "site/book-cover.webp", (url) =>
                  patch((prev) => ({
                    ...prev,
                    images: { ...prev.images, bookCover: url },
                  })),
                )
              }
            />
          </Reveal>
          <Reveal delayMs={100}>
            <Eyebrow>Resource</Eyebrow>
            <EditableText
              as="h2"
              editing={editing}
              className="mt-3 font-display text-3xl text-ink md:text-4xl"
              value={book.title}
              onChange={(title) =>
                patch((prev) => ({
                  ...prev,
                  book: { ...prev.book, title },
                }))
              }
            />
            <EditableText
              as="p"
              editing={editing}
              className="mt-2 text-lg text-muted"
              value={book.subtitle}
              onChange={(subtitle) =>
                patch((prev) => ({
                  ...prev,
                  book: { ...prev.book, subtitle },
                }))
              }
            />
            <EditableText
              as="p"
              editing={editing}
              multiline
              className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg"
              value={book.body}
              onChange={(body) =>
                patch((prev) => ({
                  ...prev,
                  book: { ...prev.book, body },
                }))
              }
            />
            <EditableText
              as="p"
              editing={editing}
              className="mt-4 text-sm text-muted"
              value={book.note}
              onChange={(note) =>
                patch((prev) => ({
                  ...prev,
                  book: { ...prev.book, note },
                }))
              }
            />
            {editing ? (
              <EditableText
                as="p"
                editing
                className="mt-3 break-all text-xs text-muted"
                value={site.bookUrl}
                onChange={(bookUrl) =>
                  patch((prev) => ({
                    ...prev,
                    site: { ...prev.site, bookUrl },
                  }))
                }
              />
            ) : null}
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={site.bookUrl} variant="secondary" external>
                View on Kendall Hunt
              </Button>
              <Button href="#contact" variant="ghost">
                Ask about coaching
              </Button>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="contact" className="scroll-mt-header" tone="stone">
        <SectionEditBadge editing={editing} label="Contact" />
        <Reveal>
          <Eyebrow>Connect</Eyebrow>
          <EditableText
            as="h2"
            editing={editing}
            className="mt-3 font-display text-3xl text-ink md:text-4xl"
            value={contact.title}
            onChange={(title) =>
              patch((prev) => ({
                ...prev,
                contact: { ...prev.contact, title },
              }))
            }
          />
          <EditableText
            as="p"
            editing={editing}
            multiline
            className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg"
            value={contact.body}
            onChange={(body) =>
              patch((prev) => ({
                ...prev,
                contact: { ...prev.contact, body },
              }))
            }
          />
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-14">
          <Reveal>
            <ContactForm />
          </Reveal>
          <Reveal delayMs={100}>
            <div className="space-y-8 lg:pt-4">
              <div>
                <p className="text-xs tracking-[0.18em] text-sage uppercase">
                  Email
                </p>
                {editing ? (
                  <EditableText
                    as="p"
                    editing
                    className="mt-2 font-display text-2xl text-ink"
                    value={site.email}
                    onChange={(email) =>
                      patch((prev) => ({
                        ...prev,
                        site: { ...prev.site, email },
                      }))
                    }
                  />
                ) : (
                  <a
                    href={`mailto:${site.email}`}
                    className="mt-2 block font-display text-2xl text-ink transition hover:text-sage-deep"
                  >
                    {site.email}
                  </a>
                )}
              </div>
              <div>
                <p className="text-xs tracking-[0.18em] text-sage uppercase">
                  Location
                </p>
                <EditableText
                  as="p"
                  editing={editing}
                  className="mt-2 text-lg text-charcoal"
                  value={site.location}
                  onChange={(location) =>
                    patch((prev) => ({
                      ...prev,
                      site: { ...prev.site, location },
                    }))
                  }
                />
                <p className="mt-1 text-sm text-muted">
                  Individual coaching is remote. Corporate work can be in
                  person, remote, or hybrid.
                </p>
              </div>
              <div>
                <p className="text-xs tracking-[0.18em] text-sage uppercase">
                  Discovery session
                </p>
                <p className="mt-2 text-base leading-relaxed text-muted">
                  Prefer to talk first? Request a free 30-minute discovery
                  session by email.
                </p>
                <div className="mt-5">
                  <Button href={site.scheduleUrl} variant="secondary" external>
                    Email to schedule
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
