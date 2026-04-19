import { useSelector } from 'react-redux';
import { useMemo } from 'react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { selectProjectsWithTaskCounts } from '../../store/selectors/projectSelectors';
import { FolderOpen } from 'lucide-react';

const ProjectOverview = () => {
  const projectsWithCounts = useSelector(selectProjectsWithTaskCounts);

  const activeProjects = useMemo(() => {
    return projectsWithCounts.filter(p => p.status === 'active').slice(0, 3);
  }, [projectsWithCounts]);

  return (
    <Card className="w-full">
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
        <FolderOpen className="w-5 h-5 sm:w-6 sm:h-6 text-secondary-600 flex-shrink-0" />
        <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">Active Projects</h3>
      </div>
      <div className="space-y-3 sm:space-y-4">
        {activeProjects.length > 0 ? (
          activeProjects.map(project => (
            <div
              key={project.id}
              className="p-3 sm:p-4 bg-gradient-to-r from-secondary-50 to-primary-50 rounded-lg hover:from-secondary-100 hover:to-primary-100 transition-all duration-300 border border-secondary-100 hover:border-secondary-300"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-3 mb-3">
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm sm:text-base text-gray-900 truncate">{project.name}</p>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1 line-clamp-2">{project.description}</p>
                </div>
                <div className="flex-shrink-0">
                  <Badge status={project.status} />
                </div>
              </div>
              <div className="flex flex-col xs:flex-row xs:justify-between xs:items-center gap-2 text-xs mb-2">
                <span className="font-medium text-primary-600">{project.completedTasks}/{project.tasks} tasks completed</span>
                <span className="text-gray-500 text-right xs:text-left">{project.tasks ? Math.round((project.completedTasks / project.tasks) * 100) : 0}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 sm:h-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-primary-500 to-secondary-500 h-full transition-all duration-300 rounded-full"
                  style={{
                    width: `${project.tasks ? (project.completedTasks / project.tasks) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8 sm:py-12">
            <FolderOpen className="w-10 h-10 sm:w-12 sm:h-12 text-gray-300 mx-auto mb-3 sm:mb-4" />
            <p className="text-gray-500 font-medium text-sm sm:text-base">No active projects</p>
            <p className="text-gray-400 text-xs sm:text-sm">Create a project to get started</p>
          </div>
        )}
      </div>
    </Card>
  );
};

export default ProjectOverview;
