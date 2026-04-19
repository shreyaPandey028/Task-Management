import { useDispatch, useSelector } from 'react-redux';
import { Plus, Edit2 } from 'lucide-react';
import { setFilterStatus } from '../../store/slices/tasksSlice';
import Button from '../common/Button';
import Badge from '../common/Badge';
import { formatDate, filterItems } from '../../utils/helpers';

const TaskRow = ({ task, onEdit, onToggle }) => {
  return (
    <tr className="border-b hover:bg-blue-50 transition">
      <td className="px-4 py-4">
        <input
          type="checkbox"
          checked={task.status === 'completed'}
          onChange={() => onToggle(task.id)}
          className="w-4 h-4 cursor-pointer rounded border-gray-300 accent-blue-600"
        />
      </td>
      <td
        className="px-4 py-4 cursor-pointer font-medium text-gray-900 hover:text-blue-600 transition"
        onClick={() => onEdit(task)}
      >
        <span className={task.status === 'completed' ? 'line-through text-gray-500' : ''}>
          {task.title}
        </span>
      </td>
      <td className="px-4 py-4">
        <Badge status={task.status} />
      </td>
      <td className="px-4 py-4 text-sm text-gray-600 hidden md:table-cell">{task.assignedTo}</td>
      <td className="px-4 py-4 text-sm text-gray-600 hidden lg:table-cell">{formatDate(task.dueDate)}</td>
      <td className="px-4 py-4 text-center hidden lg:table-cell">
        <span
          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
            task.priority === 'high'
              ? 'bg-red-100 text-red-700'
              : task.priority === 'medium'
              ? 'bg-orange-100 text-orange-700'
              : 'bg-green-100 text-green-700'
          }`}
        >
          {task.priority}
        </span>
      </td>
      <td className="px-4 py-4">
        <button
          onClick={() => onEdit(task)}
          className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
        >
          <Edit2 className="w-4 h-4" />
          <span className="hidden sm:inline">Edit</span>
        </button>
      </td>
    </tr>
  );
};

const TaskList = ({ onAddTask, onEditTask }) => {
  const dispatch = useDispatch();
  const { items, filterStatus, searchTerm } = useSelector(state => state.tasks);
  const filteredTasks = filterItems(items, searchTerm, filterStatus, 'title');

  const handleToggleTask = (taskId) => {
    onEditTask(items.find(t => t.id === taskId));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {['all', 'completed', 'pending'].map(status => (
            <button
              key={status}
              onClick={() => dispatch(setFilterStatus(status))}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition ${
                filterStatus === status
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
        <Button onClick={onAddTask} className="flex items-center gap-2 bg-blue-600 text-white hover:bg-blue-700 whitespace-nowrap">
          <Plus className="w-4 h-4" />
          New Task
        </Button>
      </div>

      {filteredTasks.length > 0 ? (
        <div className="bg-white border border-gray-200 rounded-lg overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 text-sm">Done</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 text-sm">Title</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 text-sm">Status</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 text-sm hidden md:table-cell">Assigned To</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 text-sm hidden lg:table-cell">Due Date</th>
                <th className="px-4 py-3 text-center font-semibold text-gray-700 text-sm hidden lg:table-cell">Priority</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700 text-sm">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredTasks.map(task => (
                <TaskRow
                  key={task.id}
                  task={task}
                  onEdit={onEditTask}
                  onToggle={handleToggleTask}
                />
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg mb-4">No tasks found</p>
          <Button onClick={onAddTask} className="bg-blue-600 text-white hover:bg-blue-700">
            Create Your First Task
          </Button>
        </div>
      )}
    </div>
  );
};

export default TaskList;
