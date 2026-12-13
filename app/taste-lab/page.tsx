import type { Metadata } from "next";
import CompoundEffect from "@/components/compound-effect";
import Order from "@/components/order";
import styles from "./taste-lab.module.css";

export const metadata: Metadata = {
  title: "Taste Lab",
  description: "Small experiments in how interfaces look, move, and feel.",
};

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
      <article className={styles.cell} aria-labelledby="order">
        <header className={styles.header}>
          <h1 id="order">[ Order ]</h1>
          <span>click to replay</span>
        </header>
        <Order className={styles.drawing} aria-label="Replay Order" />
        <footer className={styles.footer}>
          <span>x = 98(i − j)</span>
          <span>y = 49(i + j)</span>
          <span>9 discs · 3 × 3 grid</span>
          <span>3.07 s</span>
        </footer>
      </article>
    </main>
  );
}
