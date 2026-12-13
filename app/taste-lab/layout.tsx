import type { Metadata } from "next";
import type { ReactNode } from "react";
import styles from "./taste-lab.module.css";

export const metadata: Metadata = {
  robots: { index: false },
};

export default function TasteLabLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={styles.body}>{children}</body>
    </html>
  );
}
