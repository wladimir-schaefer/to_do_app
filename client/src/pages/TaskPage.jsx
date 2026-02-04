import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

function TaskPage() {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const response = await api.get('/tasks');
            setTasks(response.data);
        } catch (error) {
            if (error.response?.status === 401 || error.response?.status === 403) {
                handleLogout();
            }
        }
    };

    const handleAddTask = async (e) => {
        e.preventDefault();
        if (!newTask.trim()) return;

        try {
            const response = await api.post('/tasks', { title: newTask });
            setTasks([...tasks, response.data]);
            setNewTask('');
        } catch (error) {
            alert('Error adding task');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/');
    };

    return (
        <div className="task-container">
            <header>
                <h1>My Tasks</h1>
                <button onClick={handleLogout} className="logout-btn">Logout</button>
            </header>

            <form onSubmit={handleAddTask} className="task-form">
                <input
                    type="text"
                    placeholder="New Task..."
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    required
                />
                <button type="submit">Add</button>
            </form>

            <ul className="task-list">
                {tasks.map((task) => (
                    <li key={task.id}>
                        {task.title}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default TaskPage;
