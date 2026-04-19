export const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-US', options);
};

export const calculateStats = (items, filterKey) => {
  return {
    total: items.length,
    completed: items.filter(item => item.status === 'completed').length,
    pending: items.filter(item => item.status === 'pending').length,
  };
};

export const filterItems = (items, searchTerm, filterStatus, searchKey = 'title') => {
  return items.filter(item => {
    const matchesSearch = item[searchKey]
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || item.status === filterStatus;
    return matchesSearch && matchesStatus;
  });
};

export const sortByName = (items, key = 'title') => {
  return [...items].sort((a, b) =>
    a[key].localeCompare(b[key])
  );
};

export const getPriorityColor = (priority) => {
  const colors = {
    high: 'text-white bg-gradient-to-r from-red-500 to-red-600',
    medium: 'text-white bg-gradient-to-r from-accent-500 to-accent-600',
    low: 'text-white bg-gradient-to-r from-green-500 to-emerald-600',
  };
  return colors[priority] || colors.low;
};

export const getStatusBadgeClass = (status) => {
  const classes = {
    completed: 'bg-gradient-to-r from-green-500 to-emerald-600 text-white',
    pending: 'bg-gradient-to-r from-accent-500 to-accent-600 text-white',
    'in-progress': 'bg-gradient-to-r from-secondary-500 to-secondary-600 text-white',
    active: 'bg-gradient-to-r from-primary-500 to-primary-600 text-white',
    archived: 'bg-gradient-to-r from-gray-500 to-gray-600 text-white',
  };
  return classes[status] || classes.pending;
};

export const getStatusLabel = (status) => {
  const labels = {
    completed: 'Completed',
    pending: 'Pending',
    active: 'Active',
    archived: 'Archived',
  };
  return labels[status] || status;
};

export const calculateCompletionPercentage = (completed, total) => {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
};
