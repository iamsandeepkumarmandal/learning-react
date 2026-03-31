import Button from './common/Button.jsx';
import SideBarProjectList from './common/SideBarProjectList.jsx';

export default function SideBar({ projects, selectedProjectId, onAddProjectSelected, onProjectSelected }) {
  return (
    <aside className="w-1/4 h-screen bg-stone-900 p-4 rounded-r-lg shadow-md">
      <div className="text-white text-2xl font-bold mb-6">
        Your Projects
      </div>

      {projects?.length === 0 && 
        <div className="text-white text-2xl font-bold mb-6">No projects found</div>
      }

      <Button onClick={onAddProjectSelected}>+ Add Project</Button>

      <ul className="mt-6">
        {projects?.map((project) => (
          <SideBarProjectList key={project.id} selectedProject={project.id === selectedProjectId} project={project} onProjectSelected={onProjectSelected} />
        ))}
      </ul>
    </aside>
  )
}