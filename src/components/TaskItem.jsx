 import { useDispatch } from 'react-redux';
  import { deleteTask, toggleTask } from '../store/taskSlice';

  function TaskItem({ task }) {
    const dispatch = useDispatch();

    return (
      <div>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => dispatch(toggleTask(task.id))}
        />
        <span style={{ textDecoration: task.completed ? "line-through" : "none" }}>
          {task.text}
        </span>
        <button onClick={() => dispatch(deleteTask(task.id))}>Delete</button>
      </div>
    );
  }

  export default TaskItem;