import { useState } from 'react';                                                                                        
  import { useDispatch } from 'react-redux';
  import { addTask } from '../store/taskSlice';                                                                            
                                                                                                                           
  function TaskInput() {                                                                                                   
    const [text, setText] = useState("");
    const dispatch = useDispatch();

    function handleAdd() {
      if (text.trim() === "") return;
      dispatch(addTask(text));
      setText("");
    }

    return (
      <div>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a task..."
        />
        <button onClick={handleAdd}>Add</button>
      </div>
    );
  }

  export default TaskInput;