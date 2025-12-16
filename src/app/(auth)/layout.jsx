"use client";

import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { ThemeToggle } from "@/components/shared";
import { Card, Logo } from "@/components/ui";
import styles from "./auth.module.css";

export default function AuthLayout({ children }) {
  const router = useRouter();
  const auth =
    typeof window === "undefined" ? null : localStorage.getItem("authenticated");

  // Demo
  const status = useSelector((state) => state.auth.status);
  if (status === "authenticated" || auth) router.push("/");

  return (
    <main className={styles.main}>
      <div className={styles.header}>
        <Logo className={styles.auth_logo} />
        <ThemeToggle />
      </div>
      <div className={styles.form_container}>
        <Card className={styles.form_card} padding="medium">
          {children}
        </Card>
      </div>
    </main>
  );
}
