import { Badge, Card } from "@/components/ui";
import { ProjectProgressPie } from "../ProjectProgressPie/ProjectProgressPie";
import { ProjectAttachments } from "..";
import styles from "./ProjectDetails.module.css";

export const ProjectDetails = ({ project, onGoalChange }) => {

  return (
    <div className={styles.main}>
      <div className={styles.col_left}>
        <Card>
          <div className={styles.description}>
            <h3>Description</h3>
            <p>{project?.description}</p>
          </div>
          <div className={styles.details_container}>
            <div className={styles.detail_item}>
              <h4>Created Date</h4>
              <p>{project?.creationDate}</p>
            </div>
            <div className={styles.detail_item}>
              <h4>Due Date</h4>
              <p>{project?.dueDate}</p>
            </div>
            <div className={styles.detail_item}>
              <h4>Priority</h4>
              <Badge
                color={
                  project?.priority === "High"
                    ? "error"
                    : project?.priority === "Medium"
                    ? "warning"
                    : "success"
                }
              >
                {project?.priority}
              </Badge>
            </div>
            <div className={styles.detail_item}>
              <h4>Status</h4>
              <Badge
                color={
                  project?.status === "pending"
                    ? "pending"
                    : project?.status === "inProgress"
                    ? "in-progress"
                    : "completed"
                }
              >
                {project?.status}
              </Badge>
            </div>
          </div>
        </Card>
        <Card>
          <h3>Project Goals</h3>
          <ul className={styles.goals_list}>
            {project?.goals.map((goal) => (
              <li key={goal.id} className={styles.goal_item}>
                <div className={styles.goal_item_col}>
                  <input
                    type="checkbox"
                    checked={goal.isCompleted}
                    onChange={(e) => onGoalChange(e, goal.id)}
                  />
                  <p>{goal.title}</p>
                </div>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h3>Attachments</h3>
          <ProjectAttachments />
        </Card>
      </div>

      <div className={styles.col_right}>
        <Card>
          <h3>Tags</h3>
          <div className={styles.tags_container}>
            {project?.tags?.map((tag) => (
              <Badge key={tag} color="primary">
                {tag}
              </Badge>
            ))}
          </div>
        </Card>
        <Card>
          <h3>Task Progress</h3>
          <ProjectProgressPie tasks={project?.tasks} />
        </Card>
      </div>
    </div>
  );
};
