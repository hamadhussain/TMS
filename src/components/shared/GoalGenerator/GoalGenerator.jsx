"use client";
import { useState } from "react";
import { IconButton, MatIcon } from "@/components/ui";
import PropTypes from "prop-types";
import styles from "./GoalGenerator.module.css";

export const GoalGenerator = ({ goals = [], setGoals }) => {
  const [goalValue, setGoalValue] = useState("");

  const handleAddGoal = () => {
    if (!goalValue.trim()) return;

    const goal = {
      id: new Date().getTime(),
      title: goalValue,
      isCompleted: false,
    };
    setGoals((prev) => [...prev, goal]);
    setGoalValue("");
  };

  const markGoalAsCompleted = (id) => {
    setGoals((prev) =>
      prev.map((goal) => {
        if (goal.id === id) {
          return { ...goal, isCompleted: !goal.isCompleted };
        }

        return goal;
      })
    );
  };

  const handleDeleteGoal = (id) => {
    setGoals((prev) => prev.filter((goal) => goal.id !== id));
  };
  return (
    <>
      <div className={styles.goal_input_group}>
        <input
          type="text"
          className={styles.goals_input}
          placeholder="Write a goal"
          value={goalValue}
          onChange={(e) => setGoalValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && goalValue.trim()) {
              handleAddGoal();
            }
          }}
        />
        <button
          type="button"
          className={styles.add_btn}
          onClick={handleAddGoal}
        >
          <MatIcon iconName="add" size="small" />
        </button>
      </div>
      <ul className={styles.goals_list}>
        {goals.map((goal) => (
          <li key={goal.id} className={styles.goal_item}>
            <div className={styles.goal_item_col}>
              <input
                type="checkbox"
                checked={goal.isCompleted}
                onChange={() => markGoalAsCompleted(goal.id)}
              />
              <p>{goal.title}</p>
            </div>
            <IconButton size="small" onClick={() => handleDeleteGoal(goal.id)}>
              <MatIcon iconName="close" size="small" />
            </IconButton>
          </li>
        ))}
      </ul>
    </>
  );
};

GoalGenerator.propTypes = {
  goals: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      title: PropTypes.string,
      isCompleted: PropTypes.bool,
    })
  ),
  setGoals: PropTypes.func,
};