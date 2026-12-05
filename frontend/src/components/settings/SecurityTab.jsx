import React, { useState } from 'react';
import { Card, CardHeader, CardBody, CardFooter } from '../ui/Card';
import { Toggle } from '../ui/Toggle';
import { PasswordInput, FormActions } from '../forms';
import { Key } from 'lucide-react';
import { useToast } from '../../hooks/useToast';

export function SecurityTab({
  initialSecurity = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    twoFactor: true,
  },
  onSave,
}) {
  const [security, setSecurity] = useState(initialSecurity);
  const [errors, setErrors] = useState({});
  const { showToast } = useToast();

  const validate = () => {
    const errs = {};
    if (security.newPassword && security.newPassword.length < 8) {
      errs.newPassword = 'New password must be at least 8 characters.';
    }
    if (security.newPassword && security.newPassword !== security.confirmPassword) {
      errs.confirmPassword = 'Passwords do not match. Please re-enter.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      showToast('Please fix the validation errors before saving.', 'danger');
      return;
    }
    if (onSave) {
      onSave(security);
    } else {
      showToast('Security credentials updated successfully.', 'success');
      setSecurity({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
        twoFactor: security.twoFactor,
      });
    }
  };

  return (
    <Card className="max-w-3xl">
      <CardHeader
        title="Security & Password"
        subtitle="Manage your session encryption and password requirements"
      />
      <form onSubmit={handleSubmit} noValidate>
        <CardBody className="space-y-4">
          <div className="max-w-md space-y-4">
            <PasswordInput
              id="current-password"
              label="Current Password"
              autoComplete="current-password"
              placeholder="••••••••••••"
              value={security.currentPassword}
              onChange={(e) =>
                setSecurity({ ...security, currentPassword: e.target.value })
              }
            />

            <PasswordInput
              id="new-password"
              label="New Password"
              autoComplete="new-password"
              placeholder="Enter at least 8 characters"
              helperText="Use at least 8 characters including a mix of letters and numbers."
              value={security.newPassword}
              onChange={(e) => {
                setSecurity({ ...security, newPassword: e.target.value });
                if (errors.newPassword) setErrors({ ...errors, newPassword: null });
              }}
              error={errors.newPassword}
            />

            <PasswordInput
              id="confirm-new-password"
              label="Confirm New Password"
              autoComplete="new-password"
              placeholder="Re-type new password"
              value={security.confirmPassword}
              onChange={(e) => {
                setSecurity({ ...security, confirmPassword: e.target.value });
                if (errors.confirmPassword)
                  setErrors({ ...errors, confirmPassword: null });
              }}
              error={errors.confirmPassword}
              success={
                security.confirmPassword &&
                security.newPassword &&
                security.confirmPassword === security.newPassword
                  ? 'Passwords match'
                  : undefined
              }
            />
          </div>

          <div className="border-t border-brand-border pt-4">
            <Toggle
              checked={security.twoFactor}
              onChange={(checked) =>
                setSecurity({ ...security, twoFactor: checked })
              }
              label="Enforce Two-Factor Authentication (2FA)"
              description="Requires an authenticator app code on each session login."
            />
          </div>
        </CardBody>
        <CardFooter>
          <FormActions submitLabel="Update Password" submitIcon={Key} />
        </CardFooter>
      </form>
    </Card>
  );
}

export default SecurityTab;
