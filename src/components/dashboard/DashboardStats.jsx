import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { BarChart3, ListTodo, CheckCircle2, Clock } from 'lucide-react';

const StatCard = ({ icon: Icon, label, value, bgColor, iconColor }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
      <div className="flex items-start gap-3">
        <div className={`${bgColor} rounded-lg p-3 flex-shrink-0`}>
          <Icon className={`w-6 h-6 ${iconColor}`} />
        </div>
        <div>
          <p className="text-sm text-gray-600 font-medium">{label}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
        </div>
      </div>
    </div>
  );
};

const DashboardStats = () => {
  const { items: projects } = useSelector(state => state.projects);
  const { items: tasks } = useSelector(state => state.tasks);

  const stats = useMemo(() => {
    const totalProjects = projects.length;
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.status === 'completed').length;
    const pendingTasks = tasks.filter(t => t.status === 'pending').length;

    return {
      totalProjects,
      totalTasks,
      completedTasks,
      pendingTasks,
    };
  }, [projects, tasks]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        icon={BarChart3}
        label="Total Projects"
        value={stats.totalProjects}
        bgColor="bg-blue-100"
        iconColor="text-blue-600"
      />
      <StatCard
        icon={ListTodo}
        label="Total Tasks"
        value={stats.totalTasks}
        bgColor="bg-purple-100"
        iconColor="text-purple-600"
      />
      <StatCard
        icon={CheckCircle2}
        label="Completed Tasks"
        value={stats.completedTasks}
        bgColor="bg-green-100"
        iconColor="text-green-600"
      />
      <StatCard
        icon={Clock}
        label="Pending Tasks"
        value={stats.pendingTasks}
        bgColor="bg-orange-100"
        iconColor="text-orange-600"
      />
    </div>
  );
};

export default DashboardStats;
