import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  Shield,
  LayoutDashboard,
  Sparkles,
  SearchCheck,
  Package,
  BarChart3,
  ShieldAlert,
  Settings,
  HelpCircle,
  LogOut,
  X,
} from 'lucide-react';
import { NAV_ITEMS, SECONDARY_NAV_ITEMS } from '../../constants/navigation';
import { useAuth } from '../../context/AuthContext';
import { UserAvatar } from '../ui/UserAvatar';
import { cn } from '../../utils/cn';

const ICON_COMPONENTS = {
  LayoutDashboard,
  Sparkles,
  SearchCheck,
  Package,
  BarChart3,
  ShieldAlert,
  Settings,
  HelpCircle,
};

export function SidebarContent({ onNavigate, onHelpClick, onLogout, closeButton }) {
  const location = useLocation();
  const { user } = useAuth();

  return (
    <div className="flex flex-col justify-between h-full">
      <div className="overflow-y-auto">
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-brand-sidebarHover">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-brand-primary flex items-center justify-center shadow-subtle ring-1 ring-white/10">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold font-display text-base tracking-tight text-white">
                ReviewGuard
              </span>
              <span className="text-[10px] font-bold font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-brand-ai/20 text-teal-300 border border-brand-ai/30">
                AI
              </span>
            </div>
          </div>
          {closeButton}
        </div>

        {/* Primary Navigation */}
        <nav aria-label="Primary navigation" className="px-3 py-4 space-y-1">
          <div className="px-3 pb-2 text-[10px] uppercase font-semibold tracking-wider text-slate-400">
            Review Intelligence
          </div>
          {NAV_ITEMS.map((item) => {
            const Icon = ICON_COMPONENTS[item.icon] || LayoutDashboard;
            const isActive =
              location.pathname === item.path ||
              (item.path === '/dashboard' && location.pathname === '/');

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onNavigate}
                className={cn(
                  'relative flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-medium transition-colors group',
                  isActive
                    ? 'bg-brand-sidebarHover text-white font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-brand-sidebarHover/60'
                )}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-2 bottom-2 w-0.5 rounded-r-full bg-brand-ai"
                  />
                )}
                <div className="flex items-center gap-3 min-w-0">
                  <Icon
                    className={cn(
                      'w-4 h-4 flex-shrink-0 transition-colors',
                      isActive ? 'text-teal-400' : 'text-slate-400 group-hover:text-slate-200'
                    )}
                  />
                  <span className="truncate">{item.name}</span>
                </div>

                <div className="flex items-center gap-1.5 flex-shrink-0">
                  {item.badge && (
                    <span className="text-[10px] font-bold font-mono px-1.5 py-0.5 rounded bg-brand-ai/25 text-teal-200 border border-brand-ai/30">
                      {item.badge}
                    </span>
                  )}
                  {item.badgeCount && (
                    <span className="text-[10px] font-bold font-mono tabular-nums px-1.5 py-0.5 rounded-full bg-brand-danger text-white">
                      {item.badgeCount}
                    </span>
                  )}
                </div>
              </NavLink>
            );
          })}
        </nav>

        <div className="my-2 mx-4 border-t border-brand-sidebarHover" />

        {/* Secondary Navigation */}
        <nav aria-label="System navigation" className="px-3 py-2 space-y-1">
          <div className="px-3 pb-1 text-[10px] uppercase font-semibold tracking-wider text-slate-400">
            System
          </div>
          {SECONDARY_NAV_ITEMS.map((item) => {
            const Icon = ICON_COMPONENTS[item.icon] || Settings;

            if (item.isAction) {
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => {
                    onNavigate && onNavigate();
                    onHelpClick && onHelpClick();
                  }}
                  className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-brand-sidebarHover/60 transition-colors cursor-pointer text-left"
                >
                  <Icon className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <span>{item.name}</span>
                </button>
              );
            }

            const isActive = location.pathname === item.path;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onNavigate}
                className={cn(
                  'relative flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-medium transition-colors group',
                  isActive
                    ? 'bg-brand-sidebarHover text-white font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-brand-sidebarHover/60'
                )}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-2 bottom-2 w-0.5 rounded-r-full bg-brand-ai"
                  />
                )}
                <Icon
                  className={cn(
                    'w-4 h-4 flex-shrink-0',
                    isActive ? 'text-teal-400' : 'text-slate-400 group-hover:text-slate-200'
                  )}
                />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* User Footer */}
      <div className="p-3 border-t border-brand-sidebarHover bg-slate-950/50">
        <div className="flex items-center justify-between p-2 rounded-lg hover:bg-brand-sidebarHover/70 transition-colors">
          <div className="flex items-center gap-3 min-w-0">
            <UserAvatar name={user?.name || ''} size="sm" status="online" />
            <div className="flex flex-col text-left min-w-0">
              <span className="text-xs font-semibold text-white leading-tight truncate">
                {user?.name || ' '}
              </span>
              <span className="text-[10px] text-slate-400 truncate">
                {user?.role || 'Lead Trust Officer'}
              </span>
            </div>
          </div>

          {onLogout ? (
            <button
              type="button"
              onClick={onLogout}
              title="Sign Out"
              aria-label="Sign Out"
              className="text-slate-400 hover:text-red-400 p-1.5 rounded-md transition-colors cursor-pointer flex-shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          ) : (
            <NavLink
              to="/settings"
              title="Account Settings"
              aria-label="Account Settings"
              className="text-slate-400 hover:text-white p-1.5 rounded-md transition-colors flex-shrink-0"
            >
              <Settings className="w-4 h-4" />
            </NavLink>
          )}
        </div>
      </div>
    </div>
  );
}

export function Sidebar({ className = '', onHelpClick }) {
  return (
    <aside
      className={cn(
        'w-64 bg-brand-sidebar text-white flex flex-col border-r border-brand-sidebarHover h-screen sticky top-0 select-none z-30',
        className
      )}
    >
      <SidebarContent onHelpClick={onHelpClick} />
    </aside>
  );
}
export default Sidebar;
