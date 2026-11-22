import "./DisplayTask.css";

function DisplayTasks({ tasks, setTasks }) {

    function handleDelete(){
            
    }

  return (
    <div className="tasks-container">
      <h1>Tasks:</h1>
      {tasks.map((task) => {
        return (
          <div className="task">
            <p>{task.task}</p>

            <p style={{color: task.finished ? "green" : "red"}} >{task.finished ? "completed" : " not completed"}</p>

            <div className="manipulation-btn">
              <input
                type="checkbox"
                name="check"
                id="check"
                className="checkbox"
                checked={task.finished}
                onChange={() => {
                   const updatedTasks = tasks.map((t) => {
                    if (task.id === t.id) {
                      return { ...t, finished: !t.finished };
                    }
                    return t;
                  });
                  setTasks(updatedTasks);
                }}
              />
              <button className="delete-button" onClick={handleDelete}> Delete </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default DisplayTasks;
