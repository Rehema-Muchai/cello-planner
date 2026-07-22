import { mockTasks } from '../data/mockData';

function TaskBoard() {
  const columns = ['todo', 'in-progress', 'done'];

  return (
    <div>
      <h1 className="page-title">Task Board</h1>
      <div className="kanban-board">
        {columns.map(status => (
          <div key={status} className="kanban-column">
            <h3 className="column-title">{status.replace('-', ' ').toUpperCase()}</h3>
            <div className="task-list">
              {mockTasks.filter(task => task.status === status).map(task => (
                <div key={task.id} className="task-card">
                  <p>{task.title}</p>
                  <span className="assignee">Assigned to: {task.assignee}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TaskBoard;