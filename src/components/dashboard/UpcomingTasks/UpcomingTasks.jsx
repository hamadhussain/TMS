import { useMemo } from "react";
import { differenceInDays, startOfDay } from "date-fns";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { selectAllProjects } from "@/redux/features/projects";
import Link from "next/link";
import { Card, MatIcon } from "@/components/ui";
import { RenderWhen } from "@/components/shared";
import styles from "./UpcomingTasks.module.css";

export const UpcomingTasks = () => {
  const projects = useSelector(selectAllProjects);
  const tasks = useMemo(() => {
    return projects.reduce((acc, project) => {
      return [...acc, ...project.tasks];
    }, []);
  }, [projects]);
  const router = useRouter();
  const today = startOfDay(new Date());

  const upcomingTasks = tasks
    ?.filter(
      (task) =>
        task.status !== "completed" &&
        differenceInDays(new Date(task.dueDate), today) >= 0 &&
        differenceInDays(new Date(task.dueDate), today) <= 5
    )
    .slice(0, 4)
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

  const renderEndDate = (dueDate) => {
    const diffDays = differenceInDays(new Date(dueDate), today);
    switch (diffDays) {
      case 0:
        return "Due today";
      case 1:
        return "Due tomorrow";
      default:
        return `Due in ${diffDays} days`;
    }
  };

  const handleNavigateToParentProject = (projectId) => {
    router.push(`/projects/${projectId}`);
  };

  return (
    <section>
      <div className={styles.panel_header}>
        <h3>Upcoming tasks</h3>
        <Link href="/tasks">View All</Link>
      </div>
      <Card>
        <RenderWhen
          condition={upcomingTasks.length > 0}
          fallback={<p className={styles.no_tasks}>No upcoming tasks</p>}
        >
          <div className={styles.tasks_list}>
            {upcomingTasks.map((task) => {
              const projectId = projects.find((project) =>
                project.tasks.includes(task)
              )?.id;
              return (
                <div
                  key={task.id}
                  className={styles.task_item}
                  role="button"
                  onClick={() => handleNavigateToParentProject(projectId)}
                >
                  <div className={styles.task_item_col}>
                    <span
                      className={styles.status_pointer}
                      style={{
                        background:
                          differenceInDays(new Date(task.dueDate), today) <= 1
                            ? "var(--clr-error-main)"
                            : differenceInDays(new Date(task.dueDate), today) <= 3
                            ? "var(--clr-warning-light)"
                            : "var(--clr-success-light)",
                      }}
                    ></span>
                    <h4>{task.title}</h4>
                  </div>
                  <div className={styles.task_item_col}>
                    <p className={styles.due_date}>
                      {renderEndDate(task.dueDate)}
                      <MatIcon iconName="event" size="small" />
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </RenderWhen>
      </Card>
    </section>
  );
};
