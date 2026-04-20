import React from "react";

const App: React.FC = () => {
  return (
    <div style={styles.container}>
      <h1>prabin basnet
      </h1>
      <p>Frontend Web Developer</p>

      <h2>About Me</h2>
      <p>
        I'm a passionate web developer with a focus on building responsive and
        user-friendly websites using HTML, CSS, and JavaScript.
      </p>

      <h2>Skills</h2>
      <ul>
        <li>HTML & CSS</li>
        <li>JavaScript</li>
        <li>React</li>
        <li>Git & GitHub</li>
      </ul>

      <h2>Projects</h2>
      <ul>
        <li>
          <a href="#">Portfolio Website</a> – A personal portfolio built with
          HTML, CSS, and JS
        </li>
        <li>
          <a href="#">To-Do List App</a> – A simple task tracker using local
          storage
        </li>
        <li>
          <a href="#">Weather Dashboard</a> – Displays weather data using a
          public API
        </li>
      </ul>

      <h2>Contact</h2>
      <p>
        Email: <a href="mailto:prabin@example.com">prabin@example.com</a>
      </p>
      <p>
        GitHub: <a href="#">github.com/prabin</a>
      </p>
    </div>
  );
};

const styles: { container: React.CSSProperties } = {
  container: {
    padding: "20px",
    fontFamily: "Arial",
    backgroundColor: "#f4f4f4",
  },
};

export default App;