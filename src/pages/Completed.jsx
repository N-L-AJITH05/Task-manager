import { useSelector } from 'react-redux';

  function Completed() {
    const tasks = useSelector((state) => state.tasks);
    const completedTasks = tasks.filter((task) => task.completed);

    if (completedTasks.length === 0) return <p>No completed tasks yet.</p>;

    return (
      <div>
        <h1>Completed Tasks</h1>
        {completedTasks.map((task) => (
          <div key={task.id}>
            <span style={{ textDecoration: "line-through" }}>{task.text}</span>
          </div>
        ))}
      </div>
    );
  }

  export default Completed;