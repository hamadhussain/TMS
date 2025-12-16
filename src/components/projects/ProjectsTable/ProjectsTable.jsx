"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { selectAllProjects } from "@/redux/features/projects";
import { useTable } from "@/hooks";
import { formatDate } from "@/utils/helpers";
import { Badge, Button, MatIcon, ProgressBar } from "@/components/ui";
import { RenderWhen } from "@/components/shared";
import styles from "./ProjectsTable.module.css";

const tableColumns = [
  { title: "Project Name" },
  { title: "Tasks" },
  { title: "Progress" },
  { title: "Status" },
  { title: "Due Date" },
];

const formattedToday = formatDate(new Date(), "PP");

export const ProjectsTable = () => {
  const router = useRouter();
  const projects = useSelector(selectAllProjects);
  const projectsData = useMemo(() => {
    return projects
      // .filter(
      //   (project) => project.title !== "Unassigned" && project.tasks.length > 0
      // )
      .map((project) => {
        const numOfTasks = project.tasks.length;
        const numOfCompletedTasks = project.tasks.filter(
          (task) => task.status === "completed"
        ).length;

        const progressPercentage =
          (numOfCompletedTasks / numOfTasks) * 100 || 0;

        return {
          id: project.id,
          title: project.title,
          status: project.status,
          tasks: numOfTasks,
          progress: progressPercentage,
          dueDate: project.dueDate,
        };
      });
  }, [projects]);

  const rowsPerPage = 5;
  const [page, setPage] = useState(1);
  const { slicedData, tableRange } = useTable(projectsData, page, rowsPerPage);

  const handlePrevPage = () => {
    if (page === 1) return;
    setPage(page - 1);
  };

  const handleNextPage = () => {
    if (page === tableRange[tableRange.length - 1]) return;
    setPage(page + 1);
  };

  const handleNavigateToProjects = () => {
    router.push("/projects");
  };

  const handleNavigateToProject = (id) => {
    router.push(`/projects/${id}`);
  };

  useEffect(() => {
    if (slicedData.length < 1 && page !== 1) {
      setPage(page - 1);
    }
  }, [slicedData, page, setPage]);

  return (
    <>
      <div className={styles.table_container}>
        <table className={styles.table_main}>
          <thead className={styles.table_head}>
            <tr>
              {tableColumns.map(({ title }) => (
                <th
                  key={title}
                  align="left"
                >
                  {title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className={styles.table_body}>
            <RenderWhen condition={slicedData.length > 0}>
              {slicedData.map((project) => (
                <tr
                  key={project.title}
                  onClick={() => handleNavigateToProject(project.id)}
                >
                  <td>{project.title}</td>
                  <td>{project.tasks}</td>
                  <td >
                    <ProgressBar progress={project.progress} showLabel />
                  </td>
                  <td>
                    <Badge
                      color={
                        project.status === "pending"
                          ? "pending"
                          : project.status === "inProgress"
                          ? "inProgress"
                          : "completed"
                      }
                    >
                      {project.status}
                    </Badge>
                  </td>
                  <td>
                    {project.dueDate === formattedToday
                      ? "Today"
                      : project.dueDate}
                  </td>
                </tr>
              ))}
            </RenderWhen>
          </tbody>
        </table>
      </div>
      <RenderWhen
        condition={slicedData.length > 0}
        fallback={
          <div className={styles.empty_table_container}>
            <div className={styles.empty_msg}>
              <h3>No projects to view yet</h3>
              <p>
                Start your productivity journy by creating your first project.
              </p>
            </div>

            <Button
              color="primary"
              label="Start Creating"
              onClick={handleNavigateToProjects}
            />
          </div>
        }
      >
        <div className={styles.table_footer}>
          <p className={styles.pagination_text}>
            Showing {slicedData.length} out of {projectsData.length} projects
          </p>
          <RenderWhen condition={tableRange.length > 1}>
            <div className={styles.pagination_btn_container}>
              <button
                className={styles.pagination_control_btn}
                onClick={handlePrevPage}
              >
                <MatIcon iconName="navigate_before" />
              </button>
              {tableRange.map((el, index) => (
                <button
                  key={index}
                  className={`${styles.pagination_btn} ${
                    page === el && styles.activeButton
                  }`}
                  onClick={() => setPage(el)}
                >
                  {el}
                </button>
              ))}
              <button
                className={styles.pagination_control_btn}
                onClick={handleNextPage}
              >
                <MatIcon iconName="navigate_next" />
              </button>
            </div>
          </RenderWhen>
        </div>
      </RenderWhen>
    </>
  );
};
