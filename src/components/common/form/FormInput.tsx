import React, { forwardRef, useId } from "react";

export interface FormInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  containerClassName?: string;
}

export const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
  (
    {
      label,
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
    const inputId = id ?? generatedId;
    const errorId = `${inputId}-error`;
    const helperId = `${inputId}-helper`;

    return (
      <div className={`flex flex-col ${containerClassName}`}>
        {label && (
          <label
            htmlFor={inputId}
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

        <input
          ref={ref}
          id={inputId}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? errorId : helperText ? helperId : undefined
          }
          className={`w-full rounded-lg border bg-white px-3.5 py-2 text-[13.5px] leading-relaxed text-slate-700 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 ${
            error
              ? "border-[#C81E2B] focus:border-[#C81E2B] focus:ring-[#C81E2B]/15"
              : "border-slate-200 focus:border-[#0B1648] focus:ring-[#0B1648]/15 dark:border-slate-700"
          } ${className}`}
          {...props}
        />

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

FormInput.displayName = "FormInput";
