import { useSelector } from 'react-redux';
import { useMemo } from 'react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { formatDate } from '../../utils/helpers';
import { CheckCircle, Clock } from 'lucide-react';

const RecentTasks = () => {
  const { items: tasks } = useSelector(state => state.tasks);

  const recentTasks = useMemo(() => {
    return [...tasks]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);
  }, [tasks]);

  return (
    <Card className="w-full">
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
        <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-primary-600 flex-shrink-0" />
        <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">Recent Tasks</h3>
      </div>
      <div className="space-y-2 sm:space-y-3">
        {recentTasks.length > 0 ? (
          recentTasks.map(task => (
            <div
              key={task.id}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3 p-3 sm:p-4 bg-gradient-to-r from-primary-50 to-secondary-50 rounded-lg hover:from-primary-100 hover:to-secondary-100 transition-all duration-300 border border-primary-100 hover:border-primary-300"
            >
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm sm:text-base text-gray-900 truncate">{task.title}</p>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  Assigned to <span className="font-medium text-primary-600">{task.assignedTo}</span> • Due <span className="font-medium text-primary-600">{formatDate(task.dueDate)}</span>
                </p>
              </div>
              <div className="flex-shrink-0">
                <Badge status={task.status} />
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8 sm:py-12">
            <CheckCircle className="w-10 h-10 sm:w-12 sm:h-12 text-gray-300 mx-auto mb-3 sm:mb-4" />
            <p className="text-gray-500 font-medium text-sm sm:text-base">No tasks yet</p>
            <p className="text-gray-400 text-xs sm:text-sm">Start by creating a new task</p>
          </div>
        )}
      </div>
    </Card>
  );
};

export default RecentTasks;
