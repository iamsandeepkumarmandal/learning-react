import NoProjectSelectedIcon from '../assets/no-projects.png';
import Button from './common/Button.jsx';

export default function NoProjectSelected({ onAddProjectSelected }) {
  return (
    <div className='flex flex-col items-center justify-center w-3/4  h-full mt-8'>
      <img className="w-16 h-16 object-contain mb-8" src={NoProjectSelectedIcon} alt="No Project Selected" />
      <h1>No Project Selected</h1>
      <p className="text-gray-500 my-3">Select a project to get started or Create a new one</p>
      <Button onClick={onAddProjectSelected}>+ Add Project</Button>
    </div>
  )
}