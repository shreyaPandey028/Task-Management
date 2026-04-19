import { useState } from 'react';
import Button from './Button';

const Modal = ({ isOpen, title, onClose, onSubmit, children, submitLabel = 'Save' }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-premium max-w-2xl w-full mx-auto p-4 sm:p-8 animate-fadeIn max-h-[90vh] overflow-y-auto border-2 border-primary-100">
        <h2 className="text-xl sm:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600 mb-6">{title}</h2>
        <div className="mb-8 text-gray-700">{children}</div>
        <div className="flex flex-col-reverse sm:flex-row gap-3 justify-end pt-4 border-t border-primary-100">
          <Button variant="ghost" onClick={onClose} className="w-full sm:w-auto">
            Cancel
          </Button>
          <Button onClick={onSubmit} className="w-full sm:w-auto">{submitLabel}</Button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
