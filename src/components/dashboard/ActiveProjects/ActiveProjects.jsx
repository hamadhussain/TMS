import { ProjectsTable } from "@/components/projects";
import { Card } from "@/components/ui";
import styles from "./ActiveProjects.module.css";

export const ActiveProjects = () => {
  return (
    <section>
      <div className={styles.panel_header}>
        <h3>Active projects</h3>
      </div>
      <Card className={styles.main} padding="none">
        <ProjectsTable />
      </Card>
    </section>
  );
};
