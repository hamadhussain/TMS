import { formatDate } from "@/utils/helpers";
import styles from "./DashboardHeader.module.css";

export const DashboardHeader = () => {
  const todaysDateFull = formatDate(new Date(), "eeee, MMM d, yyyy");
  return (
    <div className={styles.header}>
      <p className={styles.header_date}>{todaysDateFull}</p>
      <h2>Hello, Super User!</h2>
    </div>
  );
};
