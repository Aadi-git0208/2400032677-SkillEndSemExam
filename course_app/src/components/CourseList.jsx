import React from "react";
import styles from "../styles/styles";

export default function CourseList({ courses, onDragStart, onDragEnter, onDrop }) {
  return (
    <ul style={styles.list}>
      {courses.map((course, index) => (
        <li
          key={index}
          draggable
          onDragStart={() => onDragStart(index)}
          onDragEnter={() => onDragEnter(index)}
          onDragEnd={onDrop}
          style={styles.item}
        >
          <span style={styles.number}>{index + 1}.</span> {course}
        </li>
      ))}
    </ul>
  );
}
