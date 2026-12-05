import React, { useState } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { TextInput } from './TextInput';

export function PasswordInput({
  placeholder = '••••••••••••',
  autoComplete = 'current-password',
  showIcon = true,
  disabled = false,
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <TextInput
      type={showPassword ? 'text' : 'password'}
      autoComplete={autoComplete}
      placeholder={placeholder}
      disabled={disabled}
      leftIcon={showIcon ? Lock : undefined}
      rightElement={
        <button
          type="button"
          disabled={disabled}
          onClick={() => setShowPassword((prev) => !prev)}
          aria-label={showPassword ? 'Hide password' : 'Show password'}
          title={showPassword ? 'Hide password' : 'Show password'}
          className="p-1 rounded-md text-brand-subtle hover:text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-primary/30 transition-colors disabled:opacity-40"
        >
          {showPassword ? (
            <EyeOff className="w-4 h-4" />
          ) : (
            <Eye className="w-4 h-4" />
          )}
        </button>
      }
      {...props}
    />
  );
}
export default PasswordInput;
