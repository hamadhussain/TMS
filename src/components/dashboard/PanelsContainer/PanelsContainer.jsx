import { useMemo } from "react";
import { useSelector } from "react-redux";
import { selectAllProjects } from "@/redux/features/projects";
import { useWindowSize } from "@/hooks";
import {
  ActiveProjects,
  Calendar,
  ProductivityScore,
  StatsOfTheDay,
  TasksOverview,
  UpcomingTasks,
} from "..";
import { RenderWhen } from "@/components/shared";
import styles from "./PanelsContainer.module.css";

export const PanelsContainer = () => {
  const projects = useSelector(selectAllProjects);
  const tasks = useMemo(() => {
    return projects.reduce((acc, project) => {
      return [...acc, ...project.tasks];
    }, []);
  }, [projects]);

  const {winWidth} = useWindowSize();

  return (
    <>
      {/* <StatsOfTheDay tasks={tasks} /> */}
      <div className={styles.panels_container}>
        <RenderWhen
          condition={winWidth > 550}
          fallback={
            <>
              <StatsOfTheDay tasks={tasks} />
              <ActiveProjects />
              <UpcomingTasks tasks={tasks} />
              <TasksOverview />
              <ProductivityScore tasks={tasks} />
              <Calendar />
            </>
          }
        >
          <div className={styles.col_left}>
            <StatsOfTheDay tasks={tasks} />
            <ActiveProjects />
            <TasksOverview />
          </div>
          <div className={styles.col_right}>
            <UpcomingTasks tasks={tasks} />
            <ProductivityScore tasks={tasks} />
            <Calendar />
          </div>
        </RenderWhen>
      </div>
    </>
  );
};
