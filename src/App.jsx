import { useState, useEffect } from "react";
import Header from "./components/Header";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";

function App() {
  const [categories] = useState(["Eğitim", "İş", "Kişisel", "Diğer"]);

  const [selectedCategory, setSelectedCategory] = useState("Tümü");
  const [statusFilter, setStatusFilter] = useState("Tümü");

  const getInitialTasks = () => {
    const storedTasks = localStorage.getItem("tasks");
    return storedTasks ? JSON.parse(storedTasks) : [];
  };

  const [tasks, setTasks] = useState(getInitialTasks);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleToggle = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleAddTask = ({ title, category }) => {
    const newTask = {
      id: Date.now(),
      title,
      category,
      completed: false,
    };
    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  const handleDelete = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  const handleReorder = (startIndex, endIndex) => {
    const updatedTasks = Array.from(tasks);
    const [movedTask] = updatedTasks.splice(startIndex, 1);
    updatedTasks.splice(endIndex, 0, movedTask);
    setTasks(updatedTasks);
  };

  const filteredTasks = tasks.filter((task) => {
    const categoryMatch =
      selectedCategory === "Tümü" || task.category === selectedCategory;

    const statusMatch =
      statusFilter === "Tümü" ||
      (statusFilter === "Tamamlanan" && task.completed) ||
      (statusFilter === "Tamamlanmayan" && !task.completed);

    return categoryMatch && statusMatch;
  });
  return (
    <div className="max-w-md mx-auto p-4">
      <Header />
      <TaskInput onAddTask={handleAddTask} categories={categories} />

      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400 flex-1"
        >
          <option value="Tümü">Tümü</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400 flex-1"
        >
          <option value="Tümü">Tümü</option>
          <option value="Tamamlanan">Tamamlanan</option>
          <option value="Tamamlanmayan">Tamamlanmayan</option>
        </select>
      </div>

      <TaskList
        tasks={filteredTasks}
        onToggle={handleToggle}
        onDelete={handleDelete}
        onReorder={handleReorder}
      />
    </div>
  );
}

export default App;
