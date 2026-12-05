import React from 'react';
import { Mail } from 'lucide-react';
import { TextInput } from './TextInput';

export function EmailInput({
  placeholder = 'name@company.com',
  autoComplete = 'email',
  leftIcon = Mail,
  ...props
}) {
  return (
    <TextInput
      type="email"
      autoComplete={autoComplete}
      placeholder={placeholder}
      leftIcon={leftIcon}
      {...props}
    />
  );
}
export default EmailInput;
