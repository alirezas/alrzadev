import type { ReactNode } from "react";
import styles from "./taste-lab.module.css";

export default function TasteLabLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={styles.body}>{children}</body>
    </html>
  );
}
