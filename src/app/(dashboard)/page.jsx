"use client";
import { DashboardHeader, PanelsContainer } from "@/components/dashboard";
import styles from "./dashboard.module.css";

export default function Dashboard() {
  return (
    <section className={styles.main}>
      <DashboardHeader />
      <PanelsContainer />
    </section>
  );
}
