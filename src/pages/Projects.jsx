import { useState } from 'react';
import ProjectList from '../components/projects/ProjectList';
import ProjectForm from '../components/projects/ProjectForm';

const ProjectsPage = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const handleEditProject = (project) => {
    setSelectedProject(project);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setSelectedProject(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-green-50 border border-green-100 rounded-lg p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-1">Projects</h1>
        <p className="text-gray-600">Manage and organize all your projects</p>
      </div>

      <ProjectList
        onAddProject={() => {
          setSelectedProject(null);
          setIsFormOpen(true);
        }}
        onEditProject={handleEditProject}
      />

      <ProjectForm
        isOpen={isFormOpen}
        project={selectedProject}
        onClose={handleCloseForm}
      />
    </div>
  );
};

export default ProjectsPage;
