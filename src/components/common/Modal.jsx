import { createPortal } from 'react-dom';
import { useImperativeHandle, useRef } from 'react';

export default function Modal({ children, modalRef, closeButtonText }) {
  const dialogRef = useRef();

  useImperativeHandle(modalRef, () => {
    return {
      open: () => {
        dialogRef.current.showModal();
      }
    }
  });
  return createPortal(
    <dialog className="relative rounded-lg" ref={dialogRef}>
      {children}

      <form method="dialog" className="absolute top-2 right-4">
        <button>{closeButtonText}</button>
      </form>
    </dialog>,
    document.getElementById('modal-root')
  );
}