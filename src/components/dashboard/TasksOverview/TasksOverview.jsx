"use client";

import { ProjectsBarChart } from "@/components/projects";
import { Card } from "@/components/ui";
import { useState } from "react";
import styles from './TasksOverview.module.css'

export const TasksOverview = () => {
  const [selectedView, setSelectedView] = useState("monthly");

  const handleSelectView = (view) => {
    setSelectedView(view);
  };

  return (
    <section>
      <div className={styles.panel_header}>
        <h3>Tasks overview</h3>
        <div className={styles.btn_container}>
          <button
            className={`${styles.btn} ${
              selectedView === "monthly" && styles.active
            }`}
            onClick={() => handleSelectView("monthly")}
          >
            Monthly
          </button>
          <button
            className={`${styles.btn} ${
              selectedView === "weekly" && styles.active
            }`}
            onClick={() => handleSelectView("weekly")}
          >
            Weekly
          </button>
        </div>
      </div>
      <Card padding="none">
        <div className={styles.chart_container}>
          <ProjectsBarChart selectedView={selectedView} />
          <div className={styles.chart_legend}>
            <div className={styles.legend_item}>
              <div
                className={styles.legend_color}
                style={{ backgroundColor: "rgb(133, 114, 238)" }}
              ></div>
              <p>Tasks created</p>
            </div>
            <div className={styles.legend_item}>
              <div
                className={styles.legend_color}
                style={{ backgroundColor: "#2599ef" }}
              ></div>
              <p>Tasks completed</p>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
};