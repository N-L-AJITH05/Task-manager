import { useQuery } from '@tanstack/react-query';
  import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
  import Home from './pages/Home';
  import Completed from './pages/Completed';

  function Users() {
    const { data, isLoading, isError } = useQuery({
      queryKey: ["users"],
      queryFn: () =>
        fetch("https://jsonplaceholder.typicode.com/users")
          .then((r) => r.json()),
    });

    if (isLoading) return <p>Loading...</p>;
    if (isError) return <p>Something went wrong</p>;

    return (
      <ul>
        {data.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    );
  }

  function App() {
    return (
      <BrowserRouter>
        <nav>
          <Link to="/">Home</Link> |{" "}
          <Link to="/completed">Completed</Link> |{" "}
          <Link to="/users">Users</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/completed" element={<Completed />} />
          <Route path="/users" element={<Users />} />
        </Routes>
      </BrowserRouter>
    );
  }

  export default App;