import type { Metadata } from "next";
import CompoundEffect from "@/components/compound-effect";
import styles from "./taste-lab.module.css";

export const metadata: Metadata = {
  title: "Taste Lab",
  description: "Small experiments in how interfaces look, move, and feel.",
};

export default function TasteLabPage() {
  return (
    <main className={styles.main} aria-label="Taste Lab">
      <CompoundEffect />
    </main>
  );
}
