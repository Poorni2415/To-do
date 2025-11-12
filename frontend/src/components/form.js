import { useState } from "react";

const Form = ({ setData }) => {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("Pending");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { title, status };

    const response = await fetch("/api/path", {
      method: "POST",
      body: JSON.stringify(data),
      headers: { "Content-Type": "application/json" },
    });

    const json = await response.json();
    if (!response.ok) setError(json.error);
    else {
      setTitle("");
      setError("");
      setData((prev) => [...prev, json]);
    }
  };

  return (
    <form className="create" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="✍️ Add a new task..."
        onChange={(e) => setTitle(e.target.value)}
        value={title}
      />
      <button type="submit">Add</button>
      {error && <div className="error">{error}</div>}
    </form>
  );
};

export default Form;
