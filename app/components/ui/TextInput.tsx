import { InputProps } from '../../../lib/types'
import { clsx } from 'clsx'

export function TextInput({
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  required = false,
  className,
  ...props
}: InputProps) {
  return (
    <div className="space-y-1">
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        required={required}
        className={clsx(
          "w-full px-3 py-2 border rounded-md shadow-sm placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors",
          error
            ? "border-red-300 focus:ring-red-500 focus:border-red-500"
            : "border-gray-300",
          className
        )}
        {...props}
      />
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  )
}

