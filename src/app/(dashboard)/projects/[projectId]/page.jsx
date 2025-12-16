"use client";

import { useContext, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import {
  selectProject,
  setProjectById,
  setSelectedProject,
  updateSelectedProject,
} from "@/redux/features/projects";
import { useWindowSize } from "@/hooks";
import { Breadcrumbs, RenderWhen } from "@/components/shared";
import {
  Card,
  IconButton,
  MatIcon,
  ProgressBar,
  TabButtons,
  TabPanel,
} from "@/components/ui";
import { AddTaskButton, TasksBoard, TasksList } from "@/components/tasks";
import styles from "./projectPage.module.css";
import { ProjectAttachments, ProjectDetails } from "@/components/projects";
import { PROJECT_ACTIONS } from "@/lib";
import { AppContext } from "@/context";

const { DELETE_PROJECT } = PROJECT_ACTIONS;

const tabOptions = [
  {
    label: "Overview",
    active: false,
  },
  {
    label: "Tasks",
    active: true,
  },

  {
    label: "Files",
    active: false,
  },
];

export default function ProjectPage({ params }) {
  const router = useRouter();
  const dispatch = useDispatch();
  const selectedProject = useSelector(selectProject);
  const projectTitle = selectedProject?.title;
  const preferedTaskView = localStorage.getItem("prefered-task-view");
  const { winWidth } = useWindowSize();
  const { handleProjectModal, setSelectedProjectAction } =
    useContext(AppContext);

  const isBookmarked = selectedProject?.isBookmarked;

  // Local state
  const [selectedView, setSelectedView] = useState(preferedTaskView || "board");
  const [allTasks, setAllTasks] = useState(selectedProject?.tasks);
  const [tabValue, setTabValue] = useState(0);

  const handleBookMark = () => {
    dispatch(
      updateSelectedProject({ ...selectedProject, isBookmarked: !isBookmarked })
    );
  };

  const handleTabChange = (tabIndex) => {
    setTabValue(tabIndex);
  };

  const handleSelectedView = (view) => {
    setSelectedView(view);
    localStorage.setItem("prefered-task-view", view);
  };

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const { destination } = result;
    const destinationColumn = destination.droppableId;
    const taskId = result.draggableId;
    const task = allTasks.find((task) => task.id === taskId);
    const updatedTask = { ...task, status: destinationColumn };

    const updatedProject = {
      ...selectedProject,
      tasks: selectedProject.tasks.map((task) =>
        task.id === taskId ? updatedTask : task
      ),
    };

    try {
      dispatch(updateSelectedProject(updatedProject));
    } catch (error) {
      console.log("Error updating project", error.message);
    }

    setAllTasks(
      allTasks.map((task) => (task.id === taskId ? updatedTask : task))
    );
  };

  const handleEdit = () => {
    router.push(`/projects/${selectedProject.id}/edit-project`);
    dispatch(setSelectedProject(selectedProject));
  };

  const handelGoalChange = (e, goalId) => {
    const { checked } = e.target;
    dispatch(
      updateSelectedProject({
        ...selectedProject,
        goals: [
          ...selectedProject.goals.map((goal) =>
            goal.id === goalId ? { ...goal, isCompleted: checked } : goal
          ),
        ],
      })
    );
  };

  // Fetch project by id
  useEffect(() => {
    dispatch(setProjectById(params.projectId));
  }, []);

  useEffect(() => {
    setAllTasks(selectedProject?.tasks);
  }, [selectedProject]);

  const numOfTasks = allTasks?.length;
  const numOfCompletedTasks = allTasks?.filter(
    (task) => task.status === "completed"
  ).length;
  const progressPercentage = (numOfCompletedTasks / numOfTasks) * 100 || 0;

  return (
    <section className={styles.main}>
      <div className={styles.header}>
        <div className={styles.header_container}>
          <div className={styles.header_container_col_left}>
            <Breadcrumbs />
            <div className={styles.project_title}>
              <h2>{projectTitle}</h2>
              <div className={styles.project_options}>
                <IconButton size="small" onClick={handleEdit}>
                  <MatIcon iconName="edit" />
                </IconButton>
                <IconButton size="small" onClick={handleBookMark}>
                  <MatIcon
                    iconName={isBookmarked ? "bookmark" : "bookmark_border"}
                    style={{
                      color: isBookmarked && "var(--clr-warning-main)",
                    }}
                  />
                </IconButton>
              </div>
            </div>
          </div>
          <div className={styles.header_container_col_right}>
            <div className={styles.progressbar}>
              <p style={{ marginBottom: 5 }}>
                {progressPercentage.toFixed(0)}% completed
              </p>
              <ProgressBar progress={progressPercentage} />
            </div>
          </div>
        </div>
        <div className={styles.header_options}>
          <TabButtons
            data={tabOptions}
            value={tabValue}
            onChange={handleTabChange}
          />
        </div>
      </div>
      <div className={styles.container}>
        <TabPanel value={tabValue} index={0}>
          <ProjectDetails
            project={selectedProject}
            onGoalChange={handelGoalChange}
          />
        </TabPanel>
        <TabPanel value={tabValue} index={1}>
          <RenderWhen condition={winWidth > 600}>
            <div className={styles.board_options}>
              <div className={styles.board_view}>
                <p
                  className={`${styles.view_btn} ${
                    selectedView === "board" ? styles.active : ""
                  }`}
                  onClick={() => handleSelectedView("board")}
                >
                  <MatIcon iconName="view_kanban" />
                  Kanban Board
                </p>
                <p
                  className={`${styles.view_btn} ${
                    selectedView === "list" ? styles.active : ""
                  }`}
                  onClick={() => handleSelectedView("list")}
                >
                  <MatIcon iconName="format_list_bulleted" />
                  List
                </p>
              </div>
              <AddTaskButton />
            </div>
          </RenderWhen>
          <RenderWhen condition={selectedProject !== null}>
            <RenderWhen
              condition={selectedView === "board" && winWidth > 600}
              fallback={<TasksList tasks={selectedProject?.tasks} />}
            >
              <TasksBoard tasks={allTasks} onDragEnd={handleDragEnd} />
            </RenderWhen>
          </RenderWhen>
        </TabPanel>
        <TabPanel value={tabValue} index={2}>
          <Card>
            <h3 style={{ marginBottom: "1rem" }}>Files</h3>
            <ProjectAttachments />
          </Card>
        </TabPanel>
      </div>
    </section>
  );
}
