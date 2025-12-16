"use client";

import { AppProvider } from "@/context";
import { TaskActionsModal } from "@/components/tasks/";
import { useRouter } from "next/navigation";
import { PageLoader } from "@/components/ui";
import { ProjectActionsModal } from "@/components/projects";
import { DisplayPanel, SideBar, TopBar } from "@/components/layout";
import styles from "./dashboard.module.css";
import { MobileBar } from "@/components/layout/MobileBar/MobileBar";
import { useSelector } from "react-redux";


export default function DashboardLayout({ children }) {
  const router = useRouter();

  // Demo
  const status = useSelector((state) => state.auth.status);
  const auth =  typeof window === "undefined" ? null : localStorage.getItem("authenticated");

  if(status === "non-authenticated" || !auth) {
    router.push("/login");
    return <PageLoader />
  }

  return (
    <AppProvider>
      <main className={styles.main}>
        <SideBar />
        <TopBar />
        <DisplayPanel>{children}</DisplayPanel>
        <MobileBar />
      </main>
      {/* Modals */}
      <TaskActionsModal />
      <ProjectActionsModal />
    </AppProvider>
  );
}
