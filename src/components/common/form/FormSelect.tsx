import React, { forwardRef, useId } from "react";
import { ChevronDown } from "lucide-react";

export interface ISelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface FormSelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: ISelectOption[];
  placeholder?: string;
  error?: string;
  helperText?: string;
  containerClassName?: string;
}

export const FormSelect = forwardRef<HTMLSelectElement, FormSelectProps>(
  (
    {
      label,
      options,
      placeholder,
      error,
      helperText,
      id,
      className = "",
      containerClassName = "",
      required,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const selectId = id ?? generatedId;
    const errorId = `${selectId}-error`;
    const helperId = `${selectId}-helper`;

    return (
      <div className={`flex flex-col ${containerClassName}`}>
        {label && (
          <label
            htmlFor={selectId}
            className="mb-1.5 text-[13px] font-medium text-slate-700 dark:text-slate-200"
          >
            {label}
            {required && (
              <span className="ml-0.5 text-[#C81E2B]" aria-hidden="true">
                *
              </span>
            )}
          </label>
        )}

        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            required={required}
            aria-invalid={Boolean(error)}
            aria-describedby={
              error ? errorId : helperText ? helperId : undefined
            }
            className={`w-full appearance-none rounded-lg border bg-white py-2 pl-3.5 pr-9 text-[13.5px] leading-relaxed text-slate-700 transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500 dark:bg-slate-900 dark:text-slate-100 ${
              error
                ? "border-[#C81E2B] focus:border-[#C81E2B] focus:ring-[#C81E2B]/15"
                : "border-slate-200 focus:border-[#0B1648] focus:ring-[#0B1648]/15 dark:border-slate-700"
            } ${className}`}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((opt) => (
              <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                {opt.label}
              </option>
            ))}
          </select>

          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
        </div>

        {error ? (
          <p id={errorId} role="alert" className="mt-1.5 text-[12.5px] font-medium text-[#C81E2B] dark:text-red-400">
            {error}
          </p>
        ) : helperText ? (
          <p id={helperId} className="mt-1.5 text-[12.5px] leading-relaxed text-slate-500 dark:text-slate-400">
            {helperText}
          </p>
        ) : null}
      </div>
    );
  }
);

FormSelect.displayName = "FormSelect";
