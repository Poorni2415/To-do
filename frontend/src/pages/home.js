import {useState, useEffect} from 'react';
import Datadetails from '../components/data';
import Form from '../components/form';
const Home = () => {
const [data, setData] = useState([]);

useEffect(() => {
  const fetchData = async () => {
      const response = await fetch('/api/path');
      const result = await response.json();
      setData(result);
    } 
      fetchData() 
    },[])

  return (
    <div className="home">
      <h1 className="heading">📝 My To-Do List</h1>

      <div className="todo-container">
        <div className="todos">
          {data.length > 0 ? (
            data.map((item) => <Datadetails key={item._id} data={item} />)
          ) : (
            <p className="empty">No tasks yet. Add one below!</p>
          )}
        </div>
        <Form />
      </div>
    </div>
  );
};

export default Home;