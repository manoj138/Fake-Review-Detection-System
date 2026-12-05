import React, { useState, useRef, useEffect } from 'react';
import { cn } from '../../utils/cn';

export function Dropdown({
  trigger,
  children,
  align = 'right',
  width = 'w-60',
  isOpen: controlledOpen,
  onOpenChange,
  className = '',
  menuClassName = '',
}) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : uncontrolledOpen;

  const setOpen = (next) => {
    const value = typeof next === 'function' ? next(isOpen) : next;
    if (!isControlled) setUncontrolledOpen(value);
    if (onOpenChange) onOpenChange(value);
  };

  const containerRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const alignClasses = {
    left: 'left-0',
    right: 'right-0',
  };

  return (
    <div ref={containerRef} className={cn('relative inline-block', className)}>
      <div onClick={() => setOpen((prev) => !prev)}>{trigger}</div>

      {isOpen && (
        <div
          role="menu"
          className={cn(
            'fixed sm:absolute top-16 sm:top-auto sm:mt-2 bg-white rounded-xl border border-brand-border shadow-popover z-50 animate-slide-up',
            align === 'right' ? 'right-2 sm:right-0' : 'left-2 sm:left-0',
            width,
            alignClasses[align],
            menuClassName
          )}
        >
          {typeof children === 'function'
            ? children({ close: () => setOpen(false) })
            : children}
        </div>
      )}
    </div>
  );
}

export function DropdownItem({
  icon: Icon,
  children,
  description,
  onClick,
  danger = false,
  className = '',
}) {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={onClick}
      className={cn(
        'w-full flex items-start gap-2.5 px-3 py-2 rounded-lg text-left text-xs transition-colors cursor-pointer',
        danger
          ? 'text-brand-danger hover:bg-brand-dangerLight/40'
          : 'text-brand-dark hover:bg-brand-surface',
        className
      )}
    >
      {Icon && (
        <Icon
          className={cn(
            'w-4 h-4 mt-0.5 flex-shrink-0',
            danger ? 'text-brand-danger' : 'text-brand-primary'
          )}
        />
      )}
      <div className="min-w-0 flex-1">
        <p className="font-medium leading-snug">{children}</p>
        {description && (
          <p className="text-[11px] text-brand-muted leading-tight mt-0.5">{description}</p>
        )}
      </div>
    </button>
  );
}
export default Dropdown;
