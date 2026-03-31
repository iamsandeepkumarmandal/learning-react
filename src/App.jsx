import SideBar from './components/SideBar';
import AddNewProject from './components/AddNewProject';
import NoProjectSelected from './components/NoProjectSelected';
import SelectedProject from './components/SelectedProject';
import { useState } from 'react';

function App() {
  const [projectDetails, setProjectDetails] = useState({
    selectedProjectId: undefined,
    projects: [{
      id: 1,
      projectName: 'Project 1',
      projectDescription: 'Project 1 Description',
      projectDueDate: '2026-01-01',
    }],
  });

  const onAddProjectSelectedHandler = () => {
   setProjectDetails(previousProject => {
    return {
      ...previousProject,
      selectedProjectId: null,
    }
   });
  }

  const onCancelHandler = () => {
    setProjectDetails(previousProject => {
      return {
        ...previousProject,
        selectedProjectId: undefined,
      }
    });
  }

  const onSaveProjectHandler = (projectData) => {
   setProjectDetails(previousProject => {
    const newProject = {
      id: Math.random(),
      ...projectData,
    }

    return {
      ...previousProject,
      projects: [...previousProject.projects, newProject],
    }
   });
  }

  const onProjectSelectedHandler = (projectId) => {
    setProjectDetails(previousProject => {
      return {
        ...previousProject,
        selectedProjectId: projectId,
      }
    });
  }

  const onDeleteProjectHandler = () => {
    setProjectDetails(previousProject => {
      return {
        ...previousProject,
        projects: previousProject.projects.filter(project => previousProject.selectedProjectId !== project.id),
      }
    });
  }

  let contentComponent = <SelectedProject 
    project={projectDetails.projects.find(project => project.id === projectDetails.selectedProjectId)} 
    onDeleteProject={onDeleteProjectHandler} 
  />;
  if (projectDetails.selectedProjectId === undefined) {
    contentComponent = <NoProjectSelected onAddProjectSelected={onAddProjectSelectedHandler} />
  } else if (projectDetails.selectedProjectId === null) {
    contentComponent = <AddNewProject onCancel={onCancelHandler} onSave={onSaveProjectHandler} />
  }

  return (
    <main className="flex">
      <SideBar 
        projects={projectDetails.projects} 
        onAddProjectSelected={onAddProjectSelectedHandler} 
        onProjectSelected={onProjectSelectedHandler} 
        selectedProjectId={projectDetails.selectedProjectId}
      />

      { contentComponent }
    </main>
  );
}

export default App;
