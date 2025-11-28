import React from "react";
import styles from "../styles/styles";

export default function UpdatedOrder({ courses }) {
  return (
    <div style={styles.output}>
      <h3>Updated Order</h3>
      <ol>
        {courses.map((c, i) => (
          <li key={i}>{c}</li>
        ))}
      </ol>
    </div>
  );
}
