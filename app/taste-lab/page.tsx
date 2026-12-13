import type { Metadata } from "next";
import type { ReactNode } from "react";
import CompoundEffect from "@/components/compound-effect";
import { Disc, DiscStage } from "@/components/disc";
import { CenterLift, ColumnGrowth, RandomHop } from "@/components/disc/compositions";
import Order from "@/components/order";
import styles from "./taste-lab.module.css";

export const metadata: Metadata = {
  title: "Taste Lab",
  description: "Small experiments in how interfaces look, move, and feel.",
};

const discPrimitives = [
  {
    id: "enter",
    title: "Enter",
    action: "loop",
    path: "stroke 0 → 100%",
    detail: "rim +267 ms",
    hint: "Outline, then inner rim",
    timing: "2 s loop",
  },
  {
    id: "glide",
    title: "Ground XY",
    action: "loop",
    path: "Δx = ±72",
    detail: "Δy = ±36",
    hint: "Square · 4 steps · z = 0",
    timing: "2 s loop",
  },
  {
    id: "elevate",
    title: "Elevate + Land",
    action: "lift",
    path: "z = 0 ⇄ 78.5",
    detail: "13 dots",
    hint: "Lift / land",
    timing: "0.60 / 0.23 s",
  },
  {
    id: "hop",
    title: "Hop",
    action: "loop",
    path: "z = 0 → 26.8 → 0",
    detail: "No shadow",
    hint: "Vertical arc",
    timing: "0.73 s loop",
  },
  {
    id: "growth",
    title: "Growth",
    action: "grow",
    path: "h = 14 ⇄ 92.5",
    detail: "Fixed base",
    hint: "Disc ⇄ cylinder",
    timing: "0.60 / 0.23 s",
  },
  {
    id: "exit",
    title: "Exit",
    action: "loop",
    path: "stroke 100 → 0%",
    detail: "2 paths",
    hint: "Erase from the start",
    timing: "2 s loop",
  },
] as const;

const discCompositions = [
  {
    id: "order",
    title: "Order",
    action: "arrange",
    path: "x = 98(i − j)",
    detail: "y = 49(i + j)",
    hint: "9 discs · 3 × 3 grid",
    timing: "0.83 / 0.73 s",
    Drawing: Order,
  },
  {
    id: "center-lift",
    title: "Center Lift",
    action: "lift",
    path: "z = 0 ⇄ 78.5",
    detail: "13 dots",
    hint: "Center disc only",
    timing: "0.60 / 0.23 s",
    Drawing: CenterLift,
  },
  {
    id: "column-growth",
    title: "Column Growth",
    action: "grow",
    path: "hₙ = 45 × 1.58ⁿ",
    detail: "n = 0…2",
    hint: "58% growth per step",
    timing: "0.77 / 0.23 s",
    Drawing: ColumnGrowth,
  },
  {
    id: "random-hop",
    title: "Random Hop",
    action: "hop",
    path: "z = 0 → 26.8 → 0",
    detail: "3 of 9",
    hint: "Three random discs",
    timing: "0.73 s loop",
    Drawing: RandomHop,
  },
];

type DiscCardProps = {
  id: string;
  title: string;
  action: string;
  path: string;
  detail: string;
  hint: string;
  timing: string;
  children: ReactNode;
};

function DiscCard({ id, title, action, path, detail, hint, timing, children }: DiscCardProps) {
  return (
    <article className={styles.cell} aria-labelledby={id}>
      <header className={styles.header}>
        <h3 id={id}>[ {title} ]</h3>
        <span className={styles.hoverHint}>hover to {action}</span>
        <span className={styles.tapHint}>tap to toggle</span>
      </header>
      {children}
      <footer className={styles.footer}>
        <span>{path}</span>
        <span>{detail}</span>
        <span>{hint}</span>
        <span>{timing}</span>
      </footer>
    </article>
  );
}

export default function TasteLabPage() {
  return (
    <main className={styles.main} aria-label="Taste Lab">
      <article className={styles.cell} aria-labelledby="compound-effect">
        <header className={styles.header}>
          <h1 id="compound-effect">[ Compound Effect ]</h1>
          <span>click to replay</span>
        </header>
        <CompoundEffect className={styles.drawing} aria-label="Replay Compound Effect" />
        <footer className={styles.footer}>
          <span>hₙ = 45 × 1.58ⁿ</span>
          <span>n = 0…4</span>
          <span>5 columns · 58% growth per step</span>
          <span>2.07 s</span>
        </footer>
      </article>
      <section className={styles.discs} aria-labelledby="disc">
        <h1 id="disc" className={styles.sectionTitle}>Disc</h1>
        <section className={styles.primitives} aria-labelledby="disc-primitives">
          <h2 id="disc-primitives">Primitives</h2>
          {discPrimitives.map(({ id, ...card }) => (
            <DiscCard key={id} id={`disc-${id}`} {...card}>
              <DiscStage className={styles.drawing} aria-label={`Toggle disc ${card.title}`}>
                <Disc movement={id} />
              </DiscStage>
            </DiscCard>
          ))}
        </section>
        <section className={styles.compositions} aria-labelledby="disc-compositions">
          <h2 id="disc-compositions">Compositions</h2>
          {discCompositions.map(({ Drawing, ...card }) => (
            <DiscCard key={card.id} {...card}>
              <Drawing className={styles.drawing} />
            </DiscCard>
          ))}
        </section>
      </section>
    </main>
  );
}
