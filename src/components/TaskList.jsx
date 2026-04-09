const TaskList = ({ project }) => (
  <div>
    {project.tasks.map((t) => (
      <p key={t.id}>
        ✅ {t.title} — <b>{t.status}</b>
      </p>
    ))}
  </div>
);

export default TaskList;