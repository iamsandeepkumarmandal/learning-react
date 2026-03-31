import Button from './common/Button.jsx';

export default function SelectedProject({ project, onDeleteProject }) {
  if (!project) {
    return <div>No project selected</div>;
  }
  const formattedDueDate = new Date(project.projectDueDate).toLocaleDateString('en-US', { 
    year: 'numeric',
    month: 'long', 
    day: 'numeric',
  });

  return (
    <div className="w-3/4 h-screen bg-white p-4 rounded-l-lg shadow-md">
      <div className="bg-stone-300 p-4 rounded-lg ">
        <div className="flex justify-between items-center">
          Due Date: {formattedDueDate}
          <Button onClick={onDeleteProject}>Delete</Button>
        </div>
        <h1 className="text-2xl font-bold mb-4">{project.projectName}</h1>
        <p className="whitespace-pre-wrap">{project.projectDescription}</p>
      </div>
    </div>
  )
}