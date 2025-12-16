"use client";

import { ThemeContext } from "@/context";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { useContext } from "react";
import { Doughnut } from "react-chartjs-2";
import styles from "./ProjectProgressPie.module.css";

ChartJS.register(ArcElement, Tooltip, Legend);

export const ProjectProgressPie = ({ tasks = [] }) => {
  const { theme } = useContext(ThemeContext);

  const completedTasksNum = tasks?.filter(
    (task) => task.status === "completed"
  ).length;
  const inProgressTasks = tasks?.filter(
    (task) => task.status === "inProgress"
  ).length;
  const pendingTasksNum = tasks?.filter(
    (task) => task.status === "pending"
  ).length;

  const allZeroValue =
    completedTasksNum === 0 && pendingTasksNum === 0 && inProgressTasks === 0;
  const conditionalData = allZeroValue
    ? [1, 1, 1]
    : [completedTasksNum, inProgressTasks, pendingTasksNum];

  // Doughnut chart settings
  const data = {
    labels: [
      `${completedTasksNum} Completed`,
      `${inProgressTasks} In Progress`,
      `${pendingTasksNum} Not Started`,
    ],
    datasets: [
      {
        data: conditionalData,
        backgroundColor: ["#2599ef", "rgb(133, 114, 238)", "#1C304A"],
        borderColor: [`${theme === "dark" ? "#151d2c" : "#ffffff"} `],
        borderWidth: 3, // Donut border
        rotation: -190, // Rotates donut direction
        cutout: "70%", // Donut fill thickness
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: "bottom",
        boxWidth: 30,
        labels: {
          textAlign: "left",
          boxWidth: 100, // adjust this value to change the width of the labels
          usePointStyle: true, // use custom shapes for the labels
          pointStyle: "circle", // specify the shape of the labels
          padding: 18, // padding for labels
          font: {
            size: 14,
          },
          color: "#fff",
        },
      },
    },
  };

  const plugin = {
    beforeInit(chart) {
      const originalFit = chart.legend.fit; // reference of original fit function
      // override the fit function
      chart.legend.fit = function fit() {
        // call original function and bind scope in order to use `this` correctly inside it
        originalFit.bind(chart.legend)();
        // increase the width to add more space
        this.width += 20;
      };
    },
  };

  return (
    <div style={{ marginTop: "1rem" }}>
      <Doughnut
        data={data}
        options={options}
        plugins={[plugin]}
        width={250}
        height={250}
      />
    </div>
  );
};
