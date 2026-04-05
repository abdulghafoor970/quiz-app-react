
import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";

// shuffle options
function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function App() {
  // states
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [marks, setMarks] = useState(0);
  const [result, setResult] = useState(false);
  const [loading, setLoading] = useState(true);

  // fetch questions
  useEffect(() => {
    axios("https://the-trivia-api.com/v2/questions")
      .then((res) => setQuestions(res.data))
      .finally(() => setLoading(false));
  }, []);

  // shuffled options
  const options = useMemo(() => {
    if (!questions[index]) return [];
    return shuffle([
      ...questions[index].incorrectAnswers,
      questions[index].correctAnswer,
    ]);
  }, [questions, index]);

  // next question
  const next = () => {
    if (!selected) return alert("Select an option");

    if (selected === questions[index].correctAnswer) {
      setMarks(marks + 10);
    }

    if (index < questions.length - 1) {
      setIndex(index + 1);
      setSelected(null);
    } else {
      setResult(true);
    }
  };

  // restart
  const restart = () => {
    window.location.reload();
  };

  // loading
  if (loading) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

  // result
  if (result) {
    return (
      <div style={styles.container}>
        <h1>Quiz Result</h1>
        <h2>{marks} Points</h2>
        <button onClick={restart}>Restart</button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2>
        Question {index + 1} / {questions.length}
      </h2>

      <p style={styles.question}>
        {questions[index].question.text}
      </p>

      {options.map((opt, i) => (
        <div
          key={i}
          style={{
            ...styles.option,
            backgroundColor: selected === opt ? "#000" : "#fff",
            color: selected === opt ? "#fff" : "#000",
          }}
          onClick={() => setSelected(opt)}
        >
          {opt}
        </div>
      ))}

      <button style={styles.button} onClick={next}>
        Next
      </button>
    </div>
  );
}

// simple styles
const styles = {
  container: {
    maxWidth: "500px",
    margin: "50px auto",
    padding: "20px",
    border: "2px solid black",
    textAlign: "center",
    fontFamily: "sans-serif",
  },
  question: {
    margin: "20px 0",
    fontWeight: "bold",
  },
  option: {
    border: "1px solid black",
    padding: "10px",
    margin: "10px 0",
    cursor: "pointer",
  },
  button: {
    marginTop: "20px",
    padding: "10px 20px",
    backgroundColor: "black",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};

export default App;