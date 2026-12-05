import React, { useState } from 'react';
import { Card, CardHeader, CardBody, CardFooter } from '../ui/Card';
import { UserAvatar } from '../ui/UserAvatar';
import { TextInput, EmailInput, Textarea, ImageUpload, FormActions } from '../forms';
import { Save, User, Building2, Briefcase } from 'lucide-react';
import { useToast } from '../../hooks/useToast';

export function ProfileTab({
  initialProfile = {
    name: '',
    email: '',
    title: 'Lead Trust & Safety Officer',
    organization: 'Acme E-Commerce Trust Lab',
    bio: 'Overseeing review authenticity protocols and syndication bot containment.',
  },
  onSave,
}) {
  const [profile, setProfile] = useState(initialProfile);
  const [avatarFile, setAvatarFile] = useState(null);
  const [errors, setErrors] = useState({});
  const { showToast } = useToast();

  const validate = () => {
    const errs = {};
    if (!profile.name?.trim()) errs.name = 'Full name is required.';
    if (!profile.email?.trim()) {
      errs.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email.trim())) {
      errs.email = 'Please provide a valid email address.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (onSave) {
      onSave(profile);
    } else {
      showToast('Profile information updated successfully.', 'success');
    }
  };

  return (
    <Card className="max-w-3xl">
      <CardHeader
        title="Profile Information"
        subtitle="Update your administrator identity and organization credentials"
      />
      <form onSubmit={handleSubmit} noValidate>
        <CardBody className="space-y-5">
          {/* Avatar Summary */}
          <div className="flex items-center gap-4 pb-4 border-b border-brand-border">
            <UserAvatar
              name={profile.name}
              image={avatarFile instanceof File ? URL.createObjectURL(avatarFile) : undefined}
              size="xl"
              status="online"
            />
            <div>
              <h4 className="text-sm font-semibold text-brand-dark font-display">
                {profile.name || 'Administrator'}
              </h4>
              <p className="text-xs text-brand-muted">{profile.title}</p>
              <p className="text-[11px] text-brand-subtle mt-0.5">{profile.organization}</p>
            </div>
          </div>

          <ImageUpload
            id="profile-avatar"
            label="Profile Avatar"
            optional
            shape="circle"
            value={avatarFile}
            onChange={(file) => {
              setAvatarFile(file);
              if (file) {
                showToast('Avatar preview updated locally.', 'info', 2000);
              }
            }}
            helperText="Upload a square headshot to display in audit logs and team views."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextInput
              id="profile-name"
              label="Full Name"
              required
              leftIcon={User}
              value={profile.name}
              onChange={(e) => {
                setProfile({ ...profile, name: e.target.value });
                if (errors.name) setErrors({ ...errors, name: null });
              }}
              error={errors.name}
            />

            <EmailInput
              id="profile-email"
              label="Email Address"
              required
              value={profile.email}
              onChange={(e) => {
                setProfile({ ...profile, email: e.target.value });
                if (errors.email) setErrors({ ...errors, email: null });
              }}
              error={errors.email}
            />

            <TextInput
              id="profile-title"
              label="Role Title"
              leftIcon={Briefcase}
              value={profile.title}
              onChange={(e) => setProfile({ ...profile, title: e.target.value })}
            />

            <TextInput
              id="profile-org"
              label="Organization"
              leftIcon={Building2}
              value={profile.organization}
              onChange={(e) => setProfile({ ...profile, organization: e.target.value })}
            />
          </div>

          <Textarea
            id="profile-bio"
            label="Professional Bio"
            optional
            rows={3}
            maxLength={240}
            showCount
            value={profile.bio}
            onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
            helperText="Visible on internal compliance and moderation sign-offs."
          />
        </CardBody>
        <CardFooter>
          <FormActions submitLabel="Save Profile" submitIcon={Save} />
        </CardFooter>
      </form>
    </Card>
  );
}

export default ProfileTab;
