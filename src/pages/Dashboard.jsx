import DashboardStats from '../components/dashboard/DashboardStats';

const DashboardPage = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-blue-50 border border-blue-100 rounded-lg p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-1">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's your task overview</p>
      </div>

      {/* Stats */}
      <div>
        <h2 className="text-xl font-bold text-gray-800 mb-4">Performance Metrics</h2>
        <DashboardStats />
      </div>
    </div>
  );
};

export default DashboardPage;
