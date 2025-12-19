'use client';

import { useState } from 'react';
import { Header } from '@/components/Header';
import { ProjectSection } from '@/components/ProjectSection';
import { AddModal } from '@/components/AddModal';
import { useProjects } from '@/hooks/useProjects';
import { useWorkstreams } from '@/hooks/useWorkstreams';
import { useTasks } from '@/hooks/useTasks';
import { useViewState } from '@/hooks/useViewState';
import { FolderOpen, Plus } from 'lucide-react';

export default function Home() {
  const { projects, addProject, updateProject, deleteProject, toggleExpand: toggleProjectExpand } = useProjects();
  const { workstreams, addWorkstream, updateWorkstream, deleteWorkstream, deleteByProject: deleteWorkstreamsByProject, toggleExpand: toggleWorkstreamExpand } = useWorkstreams();
  const { tasks, addTask, updateTask, deleteTask, deleteByWorkstream: deleteTasksByWorkstream, addAttachment, removeAttachment, duplicateTask } = useTasks();
  const { viewState, setSortBy, toggleSortOrder, setFilters, clearFilters } = useViewState();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Handle project deletion (cascade)
  const handleDeleteProject = (projectId: string) => {
    const projectWorkstreams = workstreams.filter(w => w.projectId === projectId);
    projectWorkstreams.forEach(w => deleteTasksByWorkstream(w.id));
    deleteWorkstreamsByProject(projectId);
    deleteProject(projectId);
  };

  // Handle workstream deletion (cascade)
  const handleDeleteWorkstream = (workstreamId: string) => {
    deleteTasksByWorkstream(workstreamId);
    deleteWorkstream(workstreamId);
  };

  // Handle add project from modal
  const handleAddProject = (name: string, description?: string, color?: string) => {
    const project = addProject(name, description);
    if (color) {
      updateProject(project.id, { color });
    }
  };

  return (
    <div className="h-screen flex flex-col bg-bg-primary">
      <Header
        sortBy={viewState.sortBy}
        sortOrder={viewState.sortOrder}
        filters={viewState.filters}
        onSortByChange={setSortBy}
        onSortOrderToggle={toggleSortOrder}
        onFiltersChange={setFilters}
        onClearFilters={clearFilters}
        onAddProject={() => setIsAddModalOpen(true)}
      />

      <main className="flex-1 overflow-y-auto p-6">
        {projects.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <FolderOpen size={48} className="text-text-secondary/30 mb-4" />
            <h2 className="text-xl font-medium text-text-primary mb-2">No projects yet</h2>
            <p className="text-text-secondary mb-6">Create your first project to get started</p>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent-muted transition-colors"
            >
              <Plus size={18} />
              Create Project
            </button>
          </div>
        ) : (
          <div className="max-w-6xl mx-auto">
            {projects.map(project => {
              const projectWorkstreams = workstreams.filter(w => w.projectId === project.id);
              const projectTasks = tasks.filter(t =>
                projectWorkstreams.some(w => w.id === t.workstreamId)
              );

              return (
                <ProjectSection
                  key={project.id}
                  project={project}
                  workstreams={projectWorkstreams}
                  tasks={projectTasks}
                  onToggleExpand={() => toggleProjectExpand(project.id)}
                  onUpdateProject={(updates) => updateProject(project.id, updates)}
                  onDeleteProject={() => handleDeleteProject(project.id)}
                  onAddWorkstream={(name) => addWorkstream(project.id, name)}
                  onToggleWorkstreamExpand={toggleWorkstreamExpand}
                  onUpdateWorkstream={updateWorkstream}
                  onDeleteWorkstream={handleDeleteWorkstream}
                  onUpdateTask={updateTask}
                  onDeleteTask={deleteTask}
                  onDuplicateTask={duplicateTask}
                  onAddTask={addTask}
                  onAddAttachment={addAttachment}
                  onRemoveAttachment={removeAttachment}
                />
              );
            })}
          </div>
        )}
      </main>

      <AddModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddProject}
        type="project"
      />
    </div>
  );
}
