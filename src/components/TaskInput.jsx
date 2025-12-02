import { useState } from "react";

function TaskInput({ onAddTask, categories }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(categories[0] || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() === "") return;
    onAddTask({ title, category });
    setTitle("");
  };
  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row gap-2 mb-4 mt-4"
    >
      <input
        type="text"
        placeholder="Yeni görev ekle..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="flex-1 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400 "
      >
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
      <button
        type="submit"
        className="bg-blue-700 font-serif   text-white px-4 py-2 rounded hover:bg-blue-900 transition"
      >
        Ekle
      </button>
    </form>
  );
}

export default TaskInput;
