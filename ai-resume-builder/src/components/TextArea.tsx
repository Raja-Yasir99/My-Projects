import type { TextareaHTMLAttributes } from 'react';

type Props = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  hint?: string;
};

export default function TextArea({ label, hint, className = '', ...props }: Props) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-gray-700">{label}</span>
      <textarea
        className={
          'mt-1 w-full rounded-md border border-gray-300 bg-white p-3 shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary ' +
          className
        }
        {...props}
      />
      {hint ? <span className="mt-1 block text-xs text-gray-500">{hint}</span> : null}
    </label>
  );
}
