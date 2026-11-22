import { useState } from "react";
import DisplayTasks from "./DisplayTasks";

const initialTasks = [
  {
    id: 0,
    task: "clean the room",
    finished: false
  },
  {
    id: 1,
    task: "slap dhruv",
    finished: true
  },
];

function Hero() {
  const [tasks, setTasks] = useState(initialTasks);
  const [text, setText] = useState("");

  function handleTextChange(e) {
    setText(e.target.value);
  }

  function handleAddButton() {
    if (!text.trim()) return;

    const nextId = tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 0;

    setTasks([...tasks, { id: nextId, task: text, finished: false }]);

    setText("");
  }

//   console.log(tasks);
  return (
    <div className="textInput">
      <input onChange={handleTextChange} className="inputTask" type="text" />
      <button onClick={handleAddButton}>Add</button>
        < DisplayTasks tasks={tasks} setTasks={setTasks}/>
    </div>
  );
}

export default Hero;
