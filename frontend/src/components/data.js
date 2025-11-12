const Datadetails = ({ data, toggleStatus }) => {
  const isDone = data.status === "Done";

  return (
    <div className={`details ${isDone ? "done" : ""}`}>
      <input
        type="checkbox"
        checked={isDone}
        onChange={() => toggleStatus(data._id, data.status)}
      />
      <span className="task-title">{data.title}</span>
      <span className="status">{data.status}</span>
    </div>
  );
};

export default Datadetails;
