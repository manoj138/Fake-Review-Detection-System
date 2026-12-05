import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../hooks/useToast';
import { SidebarContent } from './Sidebar';

export function ResponsiveDrawer({ isOpen, onClose, onHelpClick }) {
  const { logout } = useAuth();
  const { showToast } = useToast();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
      <div
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-[2px] transition-opacity animate-fade-in"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 left-0 w-72 max-w-[85vw] bg-brand-sidebar text-white shadow-popover z-50 select-none border-r border-brand-sidebarHover">
        <SidebarContent
          onNavigate={onClose}
          onHelpClick={onHelpClick}
          onLogout={() => {
            onClose();
            logout();
            showToast('Signed out of session.', 'info');
          }}
          closeButton={
            <button
              type="button"
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1.5 rounded-lg transition-colors cursor-pointer"
              title="Close drawer"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
          }
        />
      </div>
    </div>
  );
}
export default ResponsiveDrawer;
