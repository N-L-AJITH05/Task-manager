import TaskInput from '../components/TaskInput';                                                                         
  import TaskList from '../components/TaskList';                                                                           
                                                                                                                           
  function Home() {
    return (                                                                                                               
      <div>
        <h1>Task Manager</h1>                                                                                              
        <TaskInput />
        <TaskList />
      </div>
    );
  }

  export default Home;