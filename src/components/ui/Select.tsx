'use client';
import { useState } from 'react';
import {
  FloatingPortal,
  autoUpdate,
  flip,
  offset,
  shift,
  size,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
} from '@floating-ui/react';
import { Check, ChevronDown } from 'lucide-react';

export interface SelectOption<T extends string | number> {
  label: string;
  value: T;
}

interface SelectProps<T extends string | number> {
  options: SelectOption<T>[];
  value: T | undefined;
  onChange: (value: T) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  className?: string;
  disabled?: boolean;
}

export const Select = <T extends string | number>({
  options,
  value,
  onChange,
  placeholder = 'Select an option...',
  label,
  error,
  className = '',
  disabled = false,
}: SelectProps<T>) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedOption = options.find((opt) => opt.value === value);

  const { refs, floatingStyles, context } = useFloating({
    open: isOpen,
    onOpenChange: setIsOpen,
    placement: 'bottom-start',
    whileElementsMounted: autoUpdate,
    middleware: [
      offset(4),
      flip(),
      shift({ padding: 8 }),
      size({
        apply({ rects, elements }) {
          Object.assign(elements.floating.style, {
            width: `${rects.reference.width}px`,
          });
        },
      }),
    ],
  });

  const { setReference, setFloating } = refs;
  const click = useClick(context);
  const dismiss = useDismiss(context);

  const { getReferenceProps, getFloatingProps } = useInteractions([
    click,
    dismiss,
  ]);

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}

      <div className="relative">
        <button
          ref={setReference}
          {...getReferenceProps()}
          type="button"
          disabled={disabled}
          className={`w-full px-3 py-2 border rounded-md transition-colors flex justify-between items-center text-sm bg-white text-left
            ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-indigo-500 hover:border-gray-400'}
            ${disabled ? 'opacity-50 cursor-not-allowed bg-gray-50' : 'cursor-pointer focus:ring-2 focus:outline-none'}
          `}
        >
          <span
            className={`block truncate ${selectedOption ? 'text-gray-900' : 'text-gray-400'}`}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-gray-400 flex-shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {isOpen && (
          <FloatingPortal>
            <div
              ref={setFloating}
              style={floatingStyles}
              {...getFloatingProps()}
              className="z-50"
            >
              <div className="w-full bg-white border border-gray-200 rounded-md shadow-lg animate-in fade-in zoom-in-95 duration-100">
                <div className="max-h-60 overflow-y-auto p-1 flex flex-col">
                  {options.length === 0 ? (
                    <div className="px-3 py-2 text-sm text-gray-500 text-center">
                      No options
                    </div>
                  ) : (
                    options.map((option) => {
                      const isSelected = option.value === value;
                      return (
                        <button
                          key={String(option.value)}
                          type="button"
                          onClick={() => {
                            onChange(option.value);
                            setIsOpen(false);
                          }}
                          className={`w-full text-left px-3 py-2 text-sm rounded flex items-center justify-between transition-colors
                        ${isSelected ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-700 hover:bg-gray-100'}
                      `}
                        >
                          <span className="block truncate pr-2">
                            {option.label}
                          </span>
                          {isSelected && (
                            <Check className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                          )}
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          </FloatingPortal>
        )}
      </div>

      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
};
