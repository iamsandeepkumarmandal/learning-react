export default function SideBarProjectList({ selectedProject, project, onProjectSelected }) {
  let buttonClasses = "w-full text-left py-2 px-4 rounded-md transition-all duration-600  hover:bg-stone-700";

  if (selectedProject) {
    buttonClasses += " bg-stone-700";
  } else {
    buttonClasses += " bg-stone-800";
  }

  return (
    <li className="text-white text-sm mb-2" >
      <button
        className={buttonClasses}
        onClick={() => onProjectSelected(project.id)}>
        {project.projectName}
      </button>
    </li>
  )
}