import React from 'react';
import { Icon } from './Icon';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  startIcon?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, startIcon, className = '', ...props }) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        {startIcon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <Icon name={startIcon} size={20} />
          </div>
        )}
        <input
          className={`
            w-full rounded-lg border border-gray-300 bg-white 
            ${startIcon ? 'pl-10' : 'pl-3'} pr-3 py-2.5 
            text-sm text-gray-900 placeholder-gray-400 
            focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary 
            disabled:bg-gray-50 disabled:text-gray-500
            ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}
            ${className}
          `}
          {...props}
        />
      </div>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
};