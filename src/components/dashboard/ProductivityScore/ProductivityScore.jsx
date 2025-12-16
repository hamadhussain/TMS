import { Card, CircularProgress } from "@/components/ui";
import styles from "./ProductivityScore.module.css";

export const ProductivityScore = ({ tasks }) => {
  const completedTasks = tasks.filter(
    (task) => task.status === "completed"
  ).length;
  
  // Calculate overall productivity score
  const totalPoints = completedTasks;
  const maxPossiblePoints = tasks.length;
  const productivityScore =
  maxPossiblePoints > 0 ? Math.round((totalPoints / maxPossiblePoints) * 1000) : 0;

  return (
    <section>
      <div className={styles.panel_header}>
        <h3>Productivity score</h3>
      </div>
      <Card>
        <CircularProgress
          progress={productivityScore}
          size={220}
          variant="half"
          system="metric"
        />
        <div className={styles.chart_stats}>
          <div className={styles.chart_stats_card}>
            <p>{tasks.length}</p>
            <h3>Total tasks</h3>
          </div>
          <div className={styles.chart_stats_card}>
            <p>{tasks.filter((task) => task.status === "completed").length}</p>
            <h3>Tasks completed</h3>
          </div>
          <div className={styles.chart_stats_card}>
            <p>
              {(
                tasks.filter((task) => task.status === "completed").length /
                tasks.length
              ).toFixed(2)}
            </p>
            <h3>Prod. average</h3>
          </div>
          <div className={styles.chart_stats_card}>
            <p className={styles.working_hours_num}>1265,89</p>
            <h3>Working hours</h3>
          </div>
        </div>
      </Card>
    </section>
  );
};
