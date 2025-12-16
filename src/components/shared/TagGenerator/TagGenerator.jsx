"use client";

import { useState } from "react";
import { Badge } from "@/components/ui";
import PropTypes from "prop-types";
import styles from "./TagGenerator.module.css";

export const TagGenerator = ({ tags = [], setTags }) => {
  const [inputValue, setInputValue] = useState("");

  const onChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
  };

  const onKeyDown = (e) => {
    const trimmedValue = e.target.value.trim().toLowerCase();
    // Add a tag when the user presses Enter
    if (e.key === "Enter" && trimmedValue) {
      // setTags((prev) => [...prev, trimmedValue]);
      setTags([...tags, trimmedValue]);
      setInputValue("");
    }
  };

  const onKeyUp = (e) => {
    if (e.key === "Backspace" && !inputValue && tags.length > 0) {
      // Remove the last tag when backspace is pressed and the input is empty
      setTags((prev) => prev.slice(0, -1));
    }
  };

  return (
    <div className={styles.container}>
      {tags.map((tag) => (
        <Badge className={styles.tag_badge} key={tag} color="primary">
          {tag}
        </Badge>
      ))}
      <input
        value={inputValue}
        placeholder={tags.length === 0 ? "Type to add a tag" : ''}
        style={{
          width: tags.length === 0 ? "100%" : "10ch",
         }}
        onKeyUp={onKeyUp}
        onKeyDown={onKeyDown}
        onChange={onChange}
        className={styles.input}
      />
    </div>
  );
};

TagGenerator.propTypes = {
  tags: PropTypes.arrayOf(PropTypes.string),
  setTags: PropTypes.func,
};