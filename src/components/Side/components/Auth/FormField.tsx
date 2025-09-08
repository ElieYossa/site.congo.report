// src/components/Auth/FormField.tsx
import React, { ReactNode } from 'react';
import { FieldError, UseFormRegisterReturn } from 'react-hook-form';

interface FormFieldProps {
  id: string;
  type: string;
  placeholder: string;
  icon?: ReactNode; // Icône optionnelle à afficher à gauche
  registerProps: UseFormRegisterReturn; // Props de react-hook-form
  error?: FieldError;
  autoComplete?: string;
  className?: string; // Classes supplémentaires pour le conteneur
}

const FormField: React.FC<FormFieldProps> = ({
  id,
  type,
  placeholder,
  icon,
  registerProps,
  error,
  autoComplete,
  className = ''
}) => {
  return (
    <div className={`w-full ${className}`}>
      <div
        className={`
          flex items-center w-full 
          bg-white  
          border 
          ${error ? 'border-red-500 dark:border-red-400' : 'border-slate-200 dark:border-slate-600'} 
          rounded-lg 
          shadow-sm 
          transition-all duration-150 ease-in-out
          focus-within:ring-2 focus-within:ring-indigo-500 dark:focus-within:ring-indigo-400
          focus-within:border-indigo-500 dark:focus-within:border-indigo-400
        `}
      >
        {icon && (
          <span className="pl-3 pr-2 text-slate-400 dark:text-gray-500">
            {icon}
          </span>
        )}
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          {...registerProps}
          className={`
            flex-1 w-full px-3 py-3 
            bg-transparent 
            text-gray-900 dark:text-gray-900 
            placeholder-gray-400 dark:placeholder-gray-500 
            focus:outline-none 
            text-sm md:text-base
            ${icon ? '' : 'pl-4'} // Ajoute un padding à gauche si pas d'icône
          `}
        />
      </div>
      {error && <p className="mt-1.5 text-xs text-red-500 dark:text-red-400">{error.message}</p>}
    </div>
  );
};

export default FormField;