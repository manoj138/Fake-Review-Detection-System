import React, { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle2, AlertTriangle, AlertCircle, Info, X } from 'lucide-react';
import { cn } from '../../utils/cn';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'success', duration = 3500) => {
    const id = Date.now() + Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);

    if (duration > 0) {
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, duration);
    }
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ showToast, removeToast }}>
      {children}
      {/* Toast Notification Container */}
      <div
        aria-live="polite"
        className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex flex-col space-y-2 pointer-events-none max-w-sm w-[calc(100vw-2rem)] sm:w-full"
      >
        {toasts.map((toast) => {
          let borderAccent = 'border-brand-border border-l-brand-primary';
          let icon = <Info className="w-4 h-4 text-brand-primary flex-shrink-0" />;

          if (toast.type === 'success') {
            icon = <CheckCircle2 className="w-4 h-4 text-brand-success flex-shrink-0" />;
            borderAccent = 'border-emerald-200 border-l-brand-success';
          } else if (toast.type === 'danger' || toast.type === 'error') {
            icon = <AlertCircle className="w-4 h-4 text-brand-danger flex-shrink-0" />;
            borderAccent = 'border-red-200 border-l-brand-danger';
          } else if (toast.type === 'warning') {
            icon = <AlertTriangle className="w-4 h-4 text-brand-warning flex-shrink-0" />;
            borderAccent = 'border-amber-200 border-l-brand-warning';
          }

          return (
            <div
              key={toast.id}
              role="status"
              className={cn(
                'pointer-events-auto flex items-center justify-between p-3.5 rounded-xl border border-l-4 bg-brand-card text-brand-dark shadow-popover transition-all duration-150 animate-slide-up',
                borderAccent
              )}
            >
              <div className="flex items-center space-x-3 text-xs sm:text-sm font-medium min-w-0">
                {icon}
                <span className="leading-snug">{toast.message}</span>
              </div>
              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => removeToast(toast.id)}
                className="ml-3 text-brand-subtle hover:text-brand-dark transition-colors p-1 rounded-md cursor-pointer flex-shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
