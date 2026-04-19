import { useDispatch, useSelector } from 'react-redux';
import { Plus } from 'lucide-react';
import { setFilterStatus } from '../../store/slices/projectsSlice';
import { selectFilteredProjects } from '../../store/selectors/projectSelectors';
import Button from '../common/Button';
import Badge from '../common/Badge';

const ProjectCard = ({ project, onEdit }) => {
  return (
    <div
      className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md transition cursor-pointer"
      onClick={() => onEdit(project)}
    >
      <h3 className="text-lg font-bold text-gray-900 mb-2">{project.name}</h3>
      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{project.description}</p>
      <div className="flex items-center justify-between mb-4">
        <Badge status={project.status} />
        <span className="text-sm font-medium text-blue-600">
          {project.completedTasks}/{project.tasks} tasks
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
        <div
          className="bg-blue-500 h-full transition-all duration-300"
          style={{
            width: `${project.tasks ? (project.completedTasks / project.tasks) * 100 : 0}%`,
          }}
        />
      </div>
    </div>
  );
};

const ProjectList = ({ onAddProject, onEditProject }) => {
  const dispatch = useDispatch();
  const { filterStatus } = useSelector(state => state.projects);
  const sortedProjects = useSelector(selectFilteredProjects);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {['all', 'active', 'completed'].map(status => (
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
        <Button onClick={onAddProject} className="flex items-center gap-2 bg-blue-600 text-white hover:bg-blue-700 whitespace-nowrap">
          <Plus className="w-4 h-4" />
          New Project
        </Button>
      </div>

      {sortedProjects.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sortedProjects.map(project => (
            <ProjectCard
              key={project.id}
              project={project}
              onEdit={onEditProject}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg mb-4">No projects found</p>
          <Button onClick={onAddProject} className="bg-blue-600 text-white hover:bg-blue-700">
            Create Your First Project
          </Button>
        </div>
      )}
    </div>
  );
};

export default ProjectList;
