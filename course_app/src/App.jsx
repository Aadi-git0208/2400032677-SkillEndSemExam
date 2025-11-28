import React, { useState, useRef } from "react";
import styles from "./styles/styles";
import CourseList from "./components/CourseList";
import UpdatedOrder from "./components/UpdatedOrder";

export default function App() {
  const [courses, setCourses] = useState([
    "Data Structures",
    "Object Oriented Programming",
    "Operating Systems",
    "FrontEnd Development",
    "Database Systems"
  ]);

  const dragItem = useRef(null);
  const dragOverItem = useRef(null);

  const handleDragStart = (index) => {
    dragItem.current = index;
  };

  const handleDragEnter = (index) => {
    dragOverItem.current = index;
  };

  const handleDrop = () => {
    const copy = [...courses];
    const draggedItem = copy[dragItem.current];

    copy.splice(dragItem.current, 1);
    copy.splice(dragOverItem.current, 0, draggedItem);
    setCourses(copy);

    dragItem.current = null;
    dragOverItem.current = null;
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Course List</h2>

      <CourseList
        courses={courses}
        onDragStart={handleDragStart}
        onDragEnter={handleDragEnter}
        onDrop={handleDrop}
      />

      <UpdatedOrder courses={courses} />
    </div>
  );
}
