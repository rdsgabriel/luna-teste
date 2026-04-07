"use client";

import anime from "animejs";
import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./page.module.css";

const painPoints = [
  { title: "Complexidade Estatística", icon: "stats" },
  { title: "Relatórios Manuais", icon: "report" },
  { title: "Risco de Não-Conformidade", icon: "alert" },
] as const;

const workflowSteps = [
  {
    title: "Input da Planilha",
    description:
      "O RH envia uma lista simples de colaboradores (planilha excel) com GHE e Setor.",
  },
  {
    title: "Identificação Rasa",
    description:
      "Nosso sistema gera links únicos e seguros. Uma avaliação rápida inicial identifica as primeiras nuances de risco.",
  },
  {
    title: "Aprofundamento Automatizado",
    description:
      "Se a análise rasa detectar risco psicossocial ou ergonômico, a Luna aprofunda automaticamente com um formulário personalizado e detalhado.",
  },
  {
    title: "Consolidação e Relatório",
    description:
      "Consolidamos os dados, aplicamos a metodologia validada (COPSOQ III) e geramos o PDF pronto para o seu PGR.",
  },
];

const securityBadges = [
  "LGPD compliant (HMAC-SHA256)",
  "NR-1 & NR-22",
  "COPSOQ III Validado",
];

function PainPointIcon({ icon }: { icon: (typeof painPoints)[number]["icon"] }) {
  if (icon === "stats") {
    return (
      <svg viewBox="0 0 24 24" className={styles.painIconSvg} aria-hidden>
        <path d="M4 18.5H20" />
        <rect x="5" y="12" width="2.8" height="5.5" rx="0.8" />
        <rect x="10.2" y="9" width="2.8" height="8.5" rx="0.8" />
        <rect x="15.4" y="6.5" width="2.8" height="11" rx="0.8" />
      </svg>
    );
  }

  if (icon === "report") {
    return (
      <svg viewBox="0 0 24 24" className={styles.painIconSvg} aria-hidden>
        <path d="M7 4.5H14.8L18 7.7V19.5H7Z" />
        <path d="M14.7 4.5V8H18" />
        <path d="M9.5 11.2H15.4" />
        <path d="M9.5 14H15.4" />
        <path d="M9.5 16.8H13.6" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className={styles.painIconSvg} aria-hidden>
      <path d="M12 4.2L20 18H4Z" />
      <path d="M12 9V13.2" />
      <circle cx="12" cy="15.9" r="0.95" />
    </svg>
  );
}

export default function Home() {
  const [showPreloader, setShowPreloader] = useState(true);

  const contentRef = useRef<HTMLDivElement | null>(null);
  const preloaderRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<HTMLElement | null>(null);

  const verticalLines = useMemo(() => Array.from({ length: 24 }, (_, i) => (i / 23) * 100), []);
  const horizontalLines = useMemo(() => Array.from({ length: 16 }, (_, i) => (i / 15) * 100), []);

  const sparkPoints = useMemo(
    () => [
      { cx: 160, cy: 88, dx: 0, dy: -7 },
      { cx: 204, cy: 106, dx: 4, dy: -4 },
      { cx: 229, cy: 146, dx: 6, dy: 0 },
      { cx: 220, cy: 196, dx: 5, dy: 4 },
      { cx: 183, cy: 229, dx: 0, dy: 6 },
      { cx: 134, cy: 230, dx: -3, dy: 5 },
      { cx: 96, cy: 196, dx: -6, dy: 3 },
      { cx: 90, cy: 145, dx: -6, dy: 0 },
      { cx: 112, cy: 104, dx: -4, dy: -4 },
    ],
    [],
  );

  useEffect(() => {
    const section = engineRef.current;
    if (!section) {
      return;
    }

    const entryPath = section.querySelector<SVGPathElement>("#engine-entry-path");
    const processPath = section.querySelector<SVGPathElement>("#engine-process-path");
    const riskPath = section.querySelector<SVGPathElement>("#engine-risk-path");
    const safePath = section.querySelector<SVGPathElement>("#engine-safe-path");
    const triagePulse = section.querySelector<SVGCircleElement>("#engine-triage-pulse");
    const coreDiamond = section.querySelector<SVGPolygonElement>("#engine-core-diamond");
    const coreInner = section.querySelector<SVGCircleElement>("#engine-core-inner");
    const coreFlash = section.querySelector<SVGCircleElement>("#engine-core-flash");
    const riskPulse = section.querySelector<SVGCircleElement>("#engine-risk-pulse");
    const safePulse = section.querySelector<SVGCircleElement>("#engine-safe-pulse");
    const riskCounter = section.querySelector<SVGTextElement>("#engine-risk-counter");
    const safeCounter = section.querySelector<SVGTextElement>("#engine-safe-counter");
    const totalCounter = section.querySelector<SVGTextElement>("#engine-total-counter");
    const stageLabels = Array.from(section.querySelectorAll<SVGTextElement>("[data-engine-stage]"));
    const particles = Array.from(section.querySelectorAll<SVGCircleElement>("[data-engine-particle]"));
    const actions = section.querySelector<HTMLElement>("#engine-actions");
    const actionPrimary = section.querySelector<HTMLElement>("#engine-action-primary");

    if (
      !entryPath ||
      !processPath ||
      !riskPath ||
      !safePath ||
      !triagePulse ||
      !coreDiamond ||
      !coreInner ||
      !coreFlash ||
      !riskPulse ||
      !safePulse ||
      !riskCounter ||
      !safeCounter ||
      !totalCounter ||
      !actions ||
      !actionPrimary
    ) {
      return;
    }

    const setupPath = (path: SVGPathElement) => {
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length}`;
      return length;
    };

    const entryLength = setupPath(entryPath);
    const processLength = setupPath(processPath);
    setupPath(riskPath);
    setupPath(safePath);
    const entryMotion = anime.path(entryPath);
    const processMotion = anime.path(processPath);
    const riskMotion = anime.path(riskPath);
    const safeMotion = anime.path(safePath);

    const startPoint = entryPath.getPointAtLength(0);
    particles.forEach((particle, index) => {
      anime.set(particle, {
        translateX: startPoint.x - index * 7,
        translateY: startPoint.y,
        opacity: 0,
        scale: 0.72,
      });
      particle.classList.add(styles.engineParticleBlurred);
    });

    const writeCounter = (node: SVGTextElement, value: number, label: string) => {
      node.textContent = `${value} ${label}`;
    };

    const counters = { risk: 8, safe: 21, total: 29 };
    writeCounter(riskCounter, counters.risk, "Riscos");
    writeCounter(safeCounter, counters.safe, "Seguros");
    writeCounter(totalCounter, counters.total, "colaboradores analisados");

    anime.set(stageLabels, { opacity: 0.46, translateY: 4 });
    anime.set([actions, actionPrimary], { opacity: 0, scale: 0.94, translateY: 8 });
    anime.set(particles, { opacity: 0, scale: 0.72 });
    anime.set([triagePulse, coreFlash, riskPulse, safePulse], {
      opacity: 0,
      scale: 0.8,
      transformOrigin: "center",
    });
    anime.set([coreDiamond, coreInner], { transformOrigin: "center center" });

    const timers = new Set<number>();
    const schedule = (callback: () => void, delay: number) => {
      const timer = window.setTimeout(() => {
        timers.delete(timer);
        callback();
      }, delay);
      timers.add(timer);
      return timer;
    };
    const runningAnimations: anime.AnimeInstance[] = [];
    let started = false;
    let stopped = false;
    let hasRevealedActions = false;
    let hasPulsedPrimary = false;
    let safeArrivals = 0;
    let batchSeed = 0;
    const triagePoint = entryPath.getPointAtLength(entryLength);
    const triageQueue = [
      { x: 214, y: 188 },
      { x: 224, y: 178 },
      { x: 232, y: 196 },
      { x: 242, y: 180 },
      { x: 250, y: 192 },
      { x: 222, y: 202 },
      { x: 236, y: 170 },
      { x: 248, y: 204 },
    ];

    const pulse = (target: SVGCircleElement, maxOpacity = 0.7) => {
      runningAnimations.push(
        anime({
          targets: target,
          opacity: [0, maxOpacity, 0],
          scale: [0.8, 1.35, 1.7],
          duration: 420,
          easing: "easeOutQuad",
        }),
      );
    };

    const flashCore = () => {
      pulse(coreFlash, 0.36);
      runningAnimations.push(
        anime({
          targets: [coreDiamond, coreInner],
          scale: [1, 1.08, 1],
          duration: 280,
          easing: "easeOutSine",
        }),
      );
    };

    const highlightStage = (index: number, duration = 260) => {
      runningAnimations.push(
        anime({
          targets: stageLabels,
          opacity: (_target: unknown, i: number) => (i === index ? 0.98 : 0.34),
          duration,
          easing: "easeOutQuad",
        }),
      );
    };

    const revealActions = () => {
      if (hasRevealedActions) {
        return;
      }
      hasRevealedActions = true;

      runningAnimations.push(
        anime({
          targets: actionPrimary,
          opacity: [0, 1],
          scale: [0.94, 1],
          translateY: [8, 0],
          duration: 420,
          easing: "easeOutCubic",
          begin: () => {
            actions.style.opacity = "1";
          },
        }),
      );
    };

    const pulsePrimaryAction = () => {
      if (hasPulsedPrimary) {
        return;
      }
      hasPulsedPrimary = true;
      runningAnimations.push(
        anime({
          targets: actionPrimary,
          scale: [1, 1.035, 1],
          boxShadow: [
            "0 4px 12px rgba(109, 40, 217, 0.16)",
            "0 8px 16px rgba(109, 40, 217, 0.25), 0 0 18px rgba(147, 51, 234, 0.24)",
            "0 4px 12px rgba(109, 40, 217, 0.16)",
          ],
          duration: 560,
          easing: "easeInOutSine",
        }),
      );
    };

    const queueParticle = (particle: SVGCircleElement, slot: { x: number; y: number }) => {
      runningAnimations.push(
        anime({
          targets: particle,
          translateX: slot.x,
          translateY: slot.y,
          duration: 260,
          easing: "easeOutSine",
          complete: () => {
            particle.classList.remove(styles.engineParticleBlurred);
          },
        }),
      );
    };

    const runBatch = () => {
      if (stopped) {
        return;
      }

      batchSeed += 1;
      const batchSize = 5 + (batchSeed % 4);
      const activeParticles = particles.slice(0, batchSize);
      let arrivedAtQueue = 0;
      let completedFlow = 0;

      highlightStage(0, 320);

      particles.forEach((particle, index) => {
        anime.set(particle, {
          translateX: startPoint.x - index * 8,
          translateY: startPoint.y,
          opacity: index < batchSize ? 0 : 0,
          scale: 0.72,
        });
        particle.classList.add(styles.engineParticleBlurred);
        particle.setAttribute("fill", "#9333EA");
      });

      activeParticles.forEach((particle, index) => {
        const slot = triageQueue[index];
        const entryDelay = index * 190;

        runningAnimations.push(
          anime({
            targets: particle,
            opacity: [0, 1],
            scale: [0.74, 1],
            duration: 280,
            delay: entryDelay,
            easing: "easeOutQuad",
          }),
        );

        runningAnimations.push(
          anime({
            targets: particle,
            translateX: entryMotion("x"),
            translateY: entryMotion("y"),
            duration: 1040,
            delay: entryDelay,
            easing: "easeOutQuart",
            complete: () => {
              if (stopped) {
                return;
              }
              queueParticle(particle, slot);
              arrivedAtQueue += 1;

              if (arrivedAtQueue !== activeParticles.length) {
                return;
              }

              highlightStage(1, 320);
              pulse(triagePulse, 0.48);

              schedule(() => {
                if (stopped) {
                  return;
                }
                flashCore();
                highlightStage(2, 320);

                activeParticles.forEach((queuedParticle, queuedIndex) => {
                  const releaseDelay = queuedIndex * 220;
                  const chooseRisk = Math.random() < 0.38;
                  const branchMotion = chooseRisk ? riskMotion : safeMotion;

                  schedule(() => {
                    if (stopped) {
                      return;
                    }

                    runningAnimations.push(
                      anime({
                        targets: queuedParticle,
                        translateX: triagePoint.x,
                        translateY: triagePoint.y,
                        duration: 180,
                        easing: "easeInOutSine",
                        complete: () => {
                          runningAnimations.push(
                            anime({
                              targets: queuedParticle,
                              translateX: processMotion("x"),
                              translateY: processMotion("y"),
                              duration: 760,
                              easing: "easeInOutExpo",
                              complete: () => {
                                runningAnimations.push(
                                  anime({
                                    targets: queuedParticle,
                                    fill: ["#9333EA", chooseRisk ? "#F29AA3" : "#81D8BD"],
                                    duration: 150,
                                    easing: "linear",
                                  }),
                                );

                                runningAnimations.push(
                                  anime({
                                    targets: queuedParticle,
                                    translateX: branchMotion("x"),
                                    translateY: branchMotion("y"),
                                    duration: chooseRisk ? 1460 : 1120,
                                    easing: chooseRisk ? "easeInOutQuad" : "easeOutCubic",
                                    complete: () => {
                                      counters.total += 1;
                                      writeCounter(totalCounter, counters.total, "colaboradores analisados");

                                      if (chooseRisk) {
                                        counters.risk += 1;
                                        writeCounter(riskCounter, counters.risk, "Riscos");
                                        pulse(riskPulse, 0.42);
                                      } else {
                                        safeArrivals += 1;
                                        counters.safe += 1;
                                        writeCounter(safeCounter, counters.safe, "Seguros");
                                        pulse(safePulse, 0.38);
                                        if (safeArrivals === 1) {
                                          pulsePrimaryAction();
                                        }
                                      }

                                      revealActions();

                                      runningAnimations.push(
                                        anime({
                                          targets: queuedParticle,
                                          opacity: [1, 0],
                                          scale: [1, 0.76],
                                          duration: 250,
                                          easing: "easeOutQuad",
                                          complete: () => {
                                            if (stopped) {
                                              return;
                                            }
                                            completedFlow += 1;
                                            if (completedFlow === activeParticles.length) {
                                              schedule(() => {
                                                runBatch();
                                              }, 1250);
                                            }
                                          },
                                        }),
                                      );
                                    },
                                  }),
                                );
                              },
                            }),
                          );
                        },
                      }),
                    );
                  }, releaseDelay);
                });
              }, 920);
            },
          }),
        );
      });
    };

    const startEngine = () => {
      if (started) {
        return;
      }
      started = true;

      runningAnimations.push(
        anime({
          targets: stageLabels,
          opacity: [0.42, 1],
          translateY: [6, 0],
          duration: 380,
          delay: anime.stagger(80),
          easing: "easeOutQuad",
        }),
      );

      runningAnimations.push(
        anime({
          targets: entryPath,
          strokeDashoffset: [entryLength, 0],
          duration: 980,
          easing: "easeInOutQuad",
        }),
      );

      runningAnimations.push(
        anime({
          targets: processPath,
          strokeDashoffset: [processLength, 0],
          duration: 880,
          delay: 120,
          easing: "easeInOutQuad",
        }),
      );

      runningAnimations.push(
        anime({
          targets: [riskPath, safePath],
          strokeDashoffset: [anime.setDashoffset, 0],
          duration: 940,
          delay: anime.stagger(170, { start: 200 }),
          easing: "easeInOutQuad",
        }),
      );

      schedule(() => {
        runBatch();
      }, 920);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }
          startEngine();
          observer.disconnect();
        });
      },
      { threshold: 0.35 },
    );

    observer.observe(section);

    return () => {
      stopped = true;
      observer.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.clear();
      runningAnimations.forEach((instance) => instance.pause());
      anime.remove([
        entryPath,
        processPath,
        riskPath,
        safePath,
        triagePulse,
        coreDiamond,
        coreInner,
        coreFlash,
        riskPulse,
        safePulse,
        totalCounter,
        ...stageLabels,
        ...particles,
        actions,
        actionPrimary,
      ]);
    };
  }, []);

  useEffect(() => {
    const preloader = preloaderRef.current;
    const content = contentRef.current;

    if (!preloader || !content) {
      return;
    }

    const gridLines = Array.from(preloader.querySelectorAll<SVGLineElement>("[data-pre-grid-line]"));
    const traceOuter = preloader.querySelector<SVGRectElement>("#pre-trace-outer");
    const traceInner = preloader.querySelector<SVGRectElement>("#pre-trace-inner");
    const corePulse = preloader.querySelector<SVGCircleElement>("#pre-core-pulse");
    const coreDot = preloader.querySelector<SVGCircleElement>("#pre-core-dot");
    const word = preloader.querySelector<HTMLElement>("#pre-word");
    const brandMark = preloader.querySelector<HTMLElement>("#pre-brand-mark");
    const sparks = Array.from(preloader.querySelectorAll<SVGCircleElement>(".pre-data-spark"));

    if (!traceOuter || !traceInner || !corePulse || !coreDot || !word || !brandMark) {
      return;
    }

    const strokeElements: SVGRectElement[] = [traceOuter, traceInner];
    strokeElements.forEach((el) => {
      const length = el.getTotalLength();
      el.style.strokeDasharray = `${length}`;
      el.style.strokeDashoffset = `${length}`;
    });

    anime.set(content, { filter: "blur(12px)", opacity: 0.9 });
    anime.set(gridLines, { opacity: 0 });
    anime.set(word, { opacity: 0, letterSpacing: "0.75em", translateY: 8 });
    anime.set(brandMark, { opacity: 0, scale: 0.62, rotate: -8, transformOrigin: "center" });
    anime.set([corePulse, coreDot], { opacity: 0, scale: 0.85, transformOrigin: "center" });
    anime.set(sparks, { opacity: 0, scale: 0.7, transformOrigin: "center" });

    let cancelled = false;

    const introTimeline = anime.timeline({
      autoplay: true,
      easing: "easeInOutQuad",
    });

    introTimeline
      .add(
        {
          targets: gridLines,
          opacity: [0, 0.42],
          duration: 930,
          delay: anime.stagger(20, {
            grid: [verticalLines.length, horizontalLines.length],
            from: "center",
          }),
        },
        0,
      )
      .add(
        {
          targets: traceOuter,
          strokeDashoffset: [anime.setDashoffset, 0],
          opacity: [0.2, 0.85],
          strokeWidth: [1.1, 1.8],
          duration: 980,
        },
        620,
      )
      .add(
        {
          targets: traceInner,
          strokeDashoffset: [anime.setDashoffset, 0],
          opacity: [0.25, 1],
          strokeWidth: [1.2, 2, 1.6],
          duration: 980,
        },
        760,
      )
      .add(
        {
          targets: word,
          opacity: [0, 1],
          letterSpacing: ["0.75em", "0.2em"],
          translateY: [8, 0],
          duration: 980,
        },
        930,
      )
      .add(
        {
          targets: word,
          opacity: [1, 0],
          scale: [1, 0.84],
          letterSpacing: ["0.2em", "0.06em"],
          duration: 420,
        },
        1720,
      )
      .add(
        {
          targets: brandMark,
          opacity: [0, 1],
          scale: [0.62, 1.04, 1],
          rotate: [-8, 0],
          duration: 520,
          easing: "easeOutBack",
        },
        1700,
      )
      .add(
        {
          targets: [corePulse, coreDot],
          opacity: [0, 1],
          scale: [0.85, 1.08, 1],
          duration: 620,
          delay: anime.stagger(120),
        },
        1240,
      )
      .add(
        {
          targets: sparks,
          opacity: [0, 0.95, 0],
          scale: [0.7, 1, 0.8],
          translateX: (el: Element) => Number((el as SVGCircleElement).dataset.dx ?? 0),
          translateY: (el: Element) => Number((el as SVGCircleElement).dataset.dy ?? 0),
          duration: 420,
          delay: anime.stagger(70, { from: "center" }),
        },
        1880,
      )
      .add(
        {
          targets: preloader,
          scale: [1, 1.035],
          opacity: [1, 0],
          duration: 370,
          easing: "easeOutCirc",
        },
        2460,
      )
      .add(
        {
          targets: content,
          filter: ["blur(12px)", "blur(0px)"],
          opacity: [0.9, 1],
          duration: 630,
          easing: "easeOutCirc",
        },
        2460,
      );

    introTimeline.finished.then(() => {
      if (cancelled) {
        return;
      }
      content.style.filter = "";
      content.style.opacity = "";
      content.style.transform = "";
      setShowPreloader(false);
    });

    return () => {
      cancelled = true;
      introTimeline.pause();
      anime.remove([
        preloader,
        content,
        ...gridLines,
        ...strokeElements,
        corePulse,
        coreDot,
        word,
        brandMark,
        ...sparks,
      ]);
    };
  }, [horizontalLines.length, sparkPoints.length, verticalLines.length]);

  useEffect(() => {
    const revealElements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!revealElements.length) {
      return;
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      revealElements.forEach((element) => {
        element.classList.add(styles.revealVisible);
      });
      return;
    }

    revealElements.forEach((element) => {
      const delay = Number(element.dataset.revealDelay ?? 0);
      if (!Number.isNaN(delay) && delay > 0) {
        element.style.transitionDelay = `${delay}ms`;
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }
          (entry.target as HTMLElement).classList.add(styles.revealVisible);
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -9% 0px",
      },
    );

    revealElements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {showPreloader && (
        <div ref={preloaderRef} className={styles.preloader}>
          <div className={styles.preOverlayGlow} />

          <svg className={styles.preloaderGrid} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            {verticalLines.map((x, index) => (
              <line
                key={`v-${index}`}
                data-pre-grid-line
                x1={x}
                y1={0}
                x2={x}
                y2={100}
                className={styles.preGridLine}
              />
            ))}
            {horizontalLines.map((y, index) => (
              <line
                key={`h-${index}`}
                data-pre-grid-line
                x1={0}
                y1={y}
                x2={100}
                y2={y}
                className={styles.preGridLine}
              />
            ))}
          </svg>

          <div className={styles.preloaderCenter}>
            <svg className={styles.preLogo} viewBox="0 0 320 320" aria-hidden>
              <rect id="pre-trace-outer" x="54" y="54" width="212" height="212" rx="30" className={styles.preTraceOuter} />
              <rect id="pre-trace-inner" x="86" y="86" width="148" height="148" rx="22" className={styles.preTraceInner} />

              <circle id="pre-core-pulse" cx="160" cy="160" r="20" className={styles.preCorePulse} />
              <circle id="pre-core-dot" cx="160" cy="160" r="4.5" className={styles.preCoreDot} />

              {sparkPoints.map((spark, index) => (
                <circle
                  key={index}
                  className={`pre-data-spark ${styles.preDataSpark}`}
                  cx={spark.cx}
                  cy={spark.cy}
                  r="2.8"
                  data-dx={spark.dx}
                  data-dy={spark.dy}
                />
              ))}
            </svg>

            <span id="pre-word" className={styles.preWord}>
              Luna
            </span>
            <span id="pre-brand-mark" className={styles.preBrandMark}>
              <span className={styles.preBrandMarkDot} />
              <span className={styles.preBrandMarkLetter}>L</span>
            </span>
          </div>
        </div>
      )}

      <div ref={contentRef} className={styles.siteContent}>
        <header className={styles.headerShell}>
          <div className={styles.header}>
            <a href="#top" className={styles.brand}>
              <span className={styles.brandMark} aria-hidden>
                <span className={styles.brandDot} />
                <span className={styles.brandLetter}>L</span>
              </span>
              <span className={styles.brandText}>Luna</span>
            </a>

            <nav className={styles.nav} aria-label="Navegação principal">
              <a href="#sistema">Sistema ⌄</a>
              <a href="#mercados">Mercados ⌄</a>
              <a href="#insights">Análises ⌄</a>
              <a href="#recursos">Recursos ⌄</a>
              <a href="#sobre">Sobre</a>
            </nav>

            <a href="#contato" className={styles.contactBtn}>
              CONTATO
            </a>
          </div>
        </header>

        <main id="top" className={styles.page}>
          <section className={styles.hero}>
            <div className={`${styles.container} ${styles.reveal}`} data-reveal>
              <p className={styles.eyebrow}>Luz e simplicidade para o seu negócio</p>
              <h1>Avaliação Psicossocial e Ergonômica sem Ansiedade.</h1>
              <p className={styles.subheadline}>
                Nós automatizamos o complexo. Você foca em cuidar das pessoas. Tudo pronto para anexar ao seu PGR
                conforme a NR-1.
              </p>
              <a href="#sistema" className={styles.primaryCta}>
                Simplifique sua Avaliação Agora.
              </a>
            </div>
          </section>

          <section id="mercados" className={styles.painSection}>
            <div className={styles.container}>
              <h2 className={styles.reveal} data-reveal>
                O desafio operacional que consome tempo e gera insegurança.
              </h2>
              <div className={styles.painGrid}>
                {painPoints.map((point, index) => (
                  <article
                    key={point.title}
                    className={`${styles.painCard} ${styles.reveal}`}
                    data-reveal
                    data-reveal-delay={70 + index * 70}
                  >
                    <span className={styles.painIcon} aria-hidden>
                      <PainPointIcon icon={point.icon} />
                    </span>
                    <p>{point.title}</p>
                  </article>
                ))}
              </div>
              <p className={`${styles.transitionText} ${styles.reveal}`} data-reveal data-reveal-delay={220}>
                A Luna vem pra resolver exatemente isso.
              </p>
            </div>
          </section>

          <section id="sistema" className={styles.flowSection}>
            <div className={styles.container}>
              <h2 className={styles.reveal} data-reveal>
                Do GHE ao Relatório: O Fluxo Automático da Luna.
              </h2>
              <div className={styles.flowLayout}>
                <ol className={styles.stepsList}>
                  {workflowSteps.map((step, index) => (
                    <li key={step.title}>
                      <article
                        data-step={index + 1}
                        className={`${styles.stepCard} ${styles.reveal}`}
                        data-reveal
                        data-reveal-delay={80 + index * 80}
                      >
                        <span className={styles.stepIndex}>0{index + 1}</span>
                        <h3>{step.title}</h3>
                        <p>{step.description}</p>
                      </article>
                    </li>
                  ))}
                </ol>

                <article
                  ref={engineRef}
                  className={`${styles.engineCardBottom} ${styles.reveal}`}
                  data-reveal
                  data-reveal-delay={220}
                >
                  <div className={styles.engineTopBottom}>
                    <h2>Motor de Triagem da Luna</h2>
                  </div>

                  <div className={styles.engineCanvasBottom}>
                    <svg viewBox="0 0 980 360" className={styles.engineSvgBottom}>
                      <defs>
                        <filter id="engineParticleBlur" x="-40%" y="-40%" width="180%" height="180%">
                          <feGaussianBlur stdDeviation="1.6" />
                        </filter>
                        <filter id="engineCoreGlow" x="-60%" y="-60%" width="220%" height="220%">
                          <feDropShadow dx="0" dy="0" stdDeviation="4.2" floodColor="#9333EA" floodOpacity="0.42" />
                        </filter>
                      </defs>

                      <text data-engine-stage x="74" y="40" className={styles.engineStageBottom}>
                        1. Envio
                      </text>
                      <text data-engine-stage x="214" y="40" className={styles.engineStageBottom}>
                        2. Triagem
                      </text>
                      <text data-engine-stage x="326" y="40" className={styles.engineStageBottom}>
                        3. Decisão
                      </text>
                      <text id="engine-total-counter" x="74" y="66" className={styles.engineFlowCounter}>
                        29 colaboradores analisados
                      </text>

                      <path id="engine-entry-path" className={styles.enginePathMain} d="M74 188 C138 188 186 188 232 188" />
                      <path id="engine-process-path" className={styles.enginePathMain} d="M232 188 C268 188 306 188 344 188" />
                      <path
                        id="engine-risk-path"
                        className={styles.enginePathRisk}
                        d="M344 188 C416 170 488 142 566 128 C632 116 688 118 734 126"
                      />
                      <path
                        id="engine-safe-path"
                        className={styles.enginePathSafe}
                        d="M344 188 C420 204 494 236 574 252 C642 264 704 260 764 248"
                      />

                      <circle id="engine-triage-pulse" cx="232" cy="188" r="7.5" className={styles.engineNodePulse} />

                      <g>
                        <polygon
                          id="engine-core-diamond"
                          points="344,170 362,188 344,206 326,188"
                          className={styles.engineCoreDiamond}
                        />
                        <circle
                          id="engine-core-inner"
                          cx="344"
                          cy="188"
                          r="4"
                          className={styles.engineCoreInner}
                          filter="url(#engineCoreGlow)"
                        />
                        <circle id="engine-core-flash" cx="344" cy="188" r="8.4" className={styles.engineCoreFlash} />
                      </g>

                      <g className={styles.engineHoverGroup}>
                        <circle id="engine-risk-pulse" cx="780" cy="126" r="10" className={styles.engineClusterPulseRisk} />
                        <circle cx="780" cy="126" r="8.5" className={styles.engineRiskAnchor} />
                        <text x="804" y="122" className={styles.engineClusterLabel}>
                          Aprofundamento
                        </text>
                        <text id="engine-risk-counter" x="804" y="140" className={styles.engineCounterText}>
                          8 Riscos
                        </text>
                        <g className={styles.engineTooltip} transform="translate(646 58)">
                          <rect width="188" height="48" rx="10" className={styles.engineTooltipBox} />
                          <text x="12" y="20" className={styles.engineTooltipText}>
                            <tspan x="12" dy="0">
                              Casos de risco seguem para
                            </tspan>
                            <tspan x="12" dy="14">
                              formulário detalhado da AET.
                            </tspan>
                          </text>
                        </g>
                      </g>

                      <g className={styles.engineHoverGroup}>
                        <circle id="engine-safe-pulse" cx="826" cy="248" r="10" className={styles.engineClusterPulseSafe} />
                        <circle cx="826" cy="248" r="8.5" className={styles.engineSafeAnchor} />
                        <text x="850" y="244" className={styles.engineClusterLabel}>
                          Consolidação
                        </text>
                        <text id="engine-safe-counter" x="850" y="262" className={styles.engineCounterText}>
                          21 Seguros
                        </text>
                        <g className={styles.engineTooltip} transform="translate(676 272)">
                          <rect width="176" height="44" rx="10" className={styles.engineTooltipBox} />
                          <text x="12" y="20" className={styles.engineTooltipText}>
                            <tspan x="12" dy="0">
                              Fluxo direto para consolidação
                            </tspan>
                            <tspan x="12" dy="14">
                              estatística e relatório final.
                            </tspan>
                          </text>
                        </g>
                      </g>

                      <circle data-engine-particle cx="0" cy="0" r="4.2" className={styles.engineParticle} />
                      <circle data-engine-particle cx="0" cy="0" r="4" className={styles.engineParticle} />
                      <circle data-engine-particle cx="0" cy="0" r="3.8" className={styles.engineParticle} />
                      <circle data-engine-particle cx="0" cy="0" r="3.6" className={styles.engineParticle} />
                      <circle data-engine-particle cx="0" cy="0" r="3.4" className={styles.engineParticle} />
                      <circle data-engine-particle cx="0" cy="0" r="3.2" className={styles.engineParticle} />
                      <circle data-engine-particle cx="0" cy="0" r="3" className={styles.engineParticle} />
                      <circle data-engine-particle cx="0" cy="0" r="2.8" className={styles.engineParticle} />
                    </svg>

                    <div id="engine-actions" className={styles.engineActions}>
                      <span id="engine-action-primary" className={styles.engineActionPrimary}>
                        Relatório pronto
                      </span>
                    </div>
                  </div>
                  <p className={styles.engineDescriptionBottom}>
                    O lote de respostas entra junto, cada bolinha passa pela triagem e segue por dois caminhos: risco
                    (vermelho, com aprofundamento) ou seguro (verde). No fim, tudo se consolida no PDF técnico.
                  </p>
                </article>
              </div>
            </div>
          </section>

          <section id="insights" className={styles.reportSection}>
            <div className={styles.container}>
              <div className={styles.reveal} data-reveal>
                <h2>Receba o Anexo Pronto para o PGR.</h2>
                <p>
                  Um relatório final estruturado para tomada de decisão técnica, com linguagem objetiva e organização
                  profissional.
                </p>
                <strong>Zero preocupação com formatação.</strong>
              </div>

              <div className={`${styles.reportMockup} ${styles.reveal}`} data-reveal data-reveal-delay={140} aria-hidden>
                <div className={styles.mockHeader}>
                  <span />
                  <span />
                  <span />
                </div>
                <div className={styles.mockTitle}>Avaliação Psicossocial e Ergonômica</div>
                <div className={styles.mockLine} />
                <div className={styles.mockLine} />
                <div className={styles.mockLineSmall} />
                <div className={styles.mockCharts}>
                  <div className={styles.mockChartPanel}>
                    <div className={styles.mockChartMeta}>
                      <span>Indicadores por GHE</span>
                      <strong>Triagem ativa</strong>
                    </div>
                    <div className={styles.mockGheTopGrid}>
                      <article className={styles.mockGheTopCard}>
                        <span className={styles.mockGheTopTitle}>GHE-01</span>
                        <div className={styles.mockGheBars}>
                          <span className={`${styles.mockGheBar} ${styles.mockGheBarA1}`} />
                          <span className={`${styles.mockGheBar} ${styles.mockGheBarA2}`} />
                          <span className={`${styles.mockGheBar} ${styles.mockGheBarA3}`} />
                          <span className={`${styles.mockGheBar} ${styles.mockGheBarA4}`} />
                        </div>
                      </article>
                      <article className={styles.mockGheTopCard}>
                        <span className={styles.mockGheTopTitle}>GHE-02</span>
                        <div className={styles.mockGheBars}>
                          <span className={`${styles.mockGheBar} ${styles.mockGheBarB1}`} />
                          <span className={`${styles.mockGheBar} ${styles.mockGheBarB2}`} />
                          <span className={`${styles.mockGheBar} ${styles.mockGheBarB3}`} />
                          <span className={`${styles.mockGheBar} ${styles.mockGheBarB4}`} />
                        </div>
                      </article>
                      <article className={styles.mockGheTopCard}>
                        <span className={styles.mockGheTopTitle}>GHE-03</span>
                        <div className={styles.mockGheBars}>
                          <span className={`${styles.mockGheBar} ${styles.mockGheBarC1}`} />
                          <span className={`${styles.mockGheBar} ${styles.mockGheBarC2}`} />
                          <span className={`${styles.mockGheBar} ${styles.mockGheBarC3}`} />
                          <span className={`${styles.mockGheBar} ${styles.mockGheBarC4}`} />
                        </div>
                      </article>
                    </div>
                    <svg className={styles.mockTrend} viewBox="0 0 220 70" aria-hidden>
                      <polyline points="8,54 52,46 96,40 140,30 184,22 212,16" className={styles.mockTrendLine} />
                      <circle cx="52" cy="46" r="2.2" className={styles.mockTrendPoint} />
                      <circle cx="140" cy="30" r="2.2" className={styles.mockTrendPoint} />
                      <circle cx="212" cy="16" r="2.2" className={styles.mockTrendPoint} />
                    </svg>
                    <div className={styles.mockTrendLabel}>Evolução da exposição psicossocial</div>
                  </div>

                  <div className={styles.mockDonutWrap}>
                    <svg className={styles.mockDonut} viewBox="0 0 120 120" aria-hidden>
                      <circle cx="60" cy="60" r="42" className={styles.mockDonutBase} />
                      <circle cx="60" cy="60" r="42" className={styles.mockDonutValue} />
                      <circle cx="60" cy="60" r="31" className={styles.mockDonutHole} />
                    </svg>
                    <span className={styles.mockDonutText}>Riscos</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="recursos" className={styles.securitySection}>
            <div className={styles.container}>
              <h2 className={styles.reveal} data-reveal>
                Em Conformidade e Seguro por Design.
              </h2>
              <div className={styles.badgesGrid}>
                {securityBadges.map((badge, index) => (
                  <article
                    key={badge}
                    className={`${styles.badge} ${styles.reveal}`}
                    data-reveal
                    data-reveal-delay={90 + index * 75}
                  >
                    <span aria-hidden>✓</span>
                    <p>{badge}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="sobre" className={styles.finalCtaSection}>
            <div className={`${styles.container} ${styles.reveal}`} data-reveal>
              <h2>Recupere o controle da sua Avaliação Ocupacional hoje.</h2>
              <a href="#contato" className={styles.secondaryCta}>
                Começar a Simplificar.
              </a>
            </div>
          </section>
        </main>

        <footer id="contato" className={styles.footer}>
          <p>Luna • Avaliação Psicossocial (COPSOQ III) + AET conforme NR-1</p>
        </footer>
      </div>
    </>
  );
}
