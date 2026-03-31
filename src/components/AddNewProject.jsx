import { useRef } from 'react';
import Input from './common/Input.jsx';
import Modal from './common/Modal.jsx';

export default function AddNewProject({ onCancel, onSave }) {
  const projectNameRef = useRef();
  const projectDescriptionRef = useRef();
  const projectDueDateRef = useRef();

  const modalRef = useRef(null);

  const onSaveProject = () => {
    const projectName = projectNameRef.current.value;
    const projectDescription = projectDescriptionRef.current.value;
    const projectDueDate = projectDueDateRef.current.value;

    if (!projectName || !projectDescription || !projectDueDate) {
      modalRef.current.open();
      return;
    }

    onSave({
      projectName: projectName,
      projectDescription: projectDescription,
      projectDueDate: projectDueDate,
    });
  }

  return (
    <>
      <Modal modalRef={modalRef} closeButtonText="X">
        <div className="p-6 w-[40rem]">
          <h1 className="text-2xl font-bold mb-4">Invalid Data</h1>
          <p className="text-gray-500">Please fill in all the fields</p>
        </div>
      </Modal>
      <div className="w-3/4 h-screen bg-white p-4 rounded-l-lg shadow-md">
        <div className="flex gap-4">
          <button className="bg-blue-500 text-white px-4 py-2 rounded-md" onClick={onSaveProject}>Save Project</button>
          <button className="bg-red-500 text-white px-4 py-2 rounded-md" onClick={onCancel}>Cancel</button>
        </div>
        <form className="mt-5">
          <Input type="text" ref={projectNameRef} label="Project Name" name="project-name" />
          <Input type="textarea" ref={projectDescriptionRef} label="Project Description" isTextArea name="project-description" />
          <Input type="date" ref={projectDueDateRef} label="Project Due Date" name="project-due-date" />
        </form>
      </div>
    </>
  )
}