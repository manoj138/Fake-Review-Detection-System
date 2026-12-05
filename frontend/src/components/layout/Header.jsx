import React, { useState } from 'react';
import {
  Menu,
  Bell,
  Search,
  Sparkles,
  ChevronDown,
  User,
  LogOut,
} from 'lucide-react';
import { Button } from '../ui/Button';
import { SearchInput } from '../ui/SearchInput';
import { Breadcrumbs } from './Breadcrumbs';
import { UserAvatar } from '../ui/UserAvatar';
import { Dropdown, DropdownItem } from '../ui/Dropdown';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useToast } from '../../hooks/useToast';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../utils/cn';

export function Header({ onMenuClick }) {
  const [searchValue, setSearchValue] = useState('');
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { showToast } = useToast();
  const { user, logout } = useAuth();

  const getBreadcrumbs = () => {
    const path = location.pathname;
    if (path === '/' || path === '/dashboard') return 'Dashboard';
    if (path.startsWith('/analyzer')) return 'Review Analyzer';
    if (path.startsWith('/reviews')) return 'Review Explorer';
    if (path.startsWith('/products')) return 'Products';
    if (path.startsWith('/analytics')) return 'Trust Analytics';
    if (path.startsWith('/reports')) return 'Reports';
    if (path.startsWith('/settings')) return 'Settings';
    return 'Intelligence';
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter' && searchValue.trim()) {
      navigate(`/reviews?q=${encodeURIComponent(searchValue.trim())}`);
      showToast(`Searching reviews for "${searchValue.trim()}"`, 'info');
      setMobileSearchOpen(false);
    }
  };

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'Syndicate Bot Cluster Detected',
      time: '12m ago',
      desc: '42 repetitive reviews matched in Electronics.',
      unread: true,
    },
    {
      id: 2,
      title: 'Report REP-8041 Escalated',
      time: '45m ago',
      desc: 'High velocity commercial spam flagged on AeroSound.',
      unread: true,
    },
    {
      id: 3,
      title: 'Accuracy Benchmark Reached',
      time: '2h ago',
      desc: 'Detection accuracy verified at 94.6% confidence.',
      unread: false,
    },
  ]);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    showToast('All notifications marked as read.', 'info', 2000);
  };

  const handleNotificationClick = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
    );
  };

  return (
    <header className="sticky top-0 z-20 bg-brand-card/95 backdrop-blur-md border-b border-brand-border px-3 sm:px-6">
      <div className="h-16 flex items-center justify-between gap-2">
        {/* Left: Mobile hamburger & Breadcrumbs */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-lg text-brand-dark hover:bg-brand-surface transition-colors flex-shrink-0 cursor-pointer"
            title="Open navigation menu"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex flex-col min-w-0">
            <span className="text-[10px] font-semibold font-mono uppercase tracking-wider text-brand-subtle hidden sm:inline">
              ReviewGuard Forensic Console
            </span>
            <div className="hidden sm:block">
              <Breadcrumbs items={[{ label: getBreadcrumbs() }]} />
            </div>
            <h2 className="text-xs font-bold font-display text-brand-dark truncate max-w-[140px] sm:hidden">
              {getBreadcrumbs()}
            </h2>
          </div>
        </div>

        {/* Middle: Desktop Search Input */}
        <div className="flex-1 max-w-md mx-3 hidden md:block">
          <SearchInput
            size="sm"
            placeholder="Search reviews, products, or signals... (Enter)"
            value={searchValue}
            onChange={setSearchValue}
            onKeyDown={handleSearchKeyDown}
          />
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 flex-shrink-0">
          <button
            type="button"
            onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
            className="md:hidden p-2 rounded-lg text-brand-muted hover:text-brand-dark hover:bg-brand-surface transition-colors cursor-pointer"
            title="Search reviews"
            aria-label="Search reviews"
          >
            <Search className="w-4.5 h-4.5" />
          </button>

          <Button
            variant="ai"
            size="sm"
            icon={Sparkles}
            onClick={() => navigate('/analyzer')}
            className="hidden sm:inline-flex"
          >
            Analyze Review
          </Button>

          {/* Notifications Dropdown */}
          <Dropdown
            align="right"
            width="w-[calc(100vw-1rem)] sm:w-80 max-w-sm"
            menuClassName="p-3"
            trigger={
              <button
                type="button"
                className="p-2 rounded-lg text-brand-muted hover:text-brand-dark hover:bg-brand-surface transition-colors relative cursor-pointer"
                title="Notifications"
                aria-label="Notifications"
              >
                <Bell className="w-4.5 h-4.5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-brand-danger ring-2 ring-white" />
                )}
              </button>
            }
          >
            {({ close }) => (
              <>
                <div className="flex items-center justify-between pb-2 border-b border-brand-border">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold text-brand-dark">
                      Alerts & Notifications
                    </span>
                    {unreadCount > 0 && (
                      <span className="text-[10px] font-bold font-mono px-1.5 py-0.5 rounded-full bg-red-50 text-brand-danger border border-red-200">
                        {unreadCount} new
                      </span>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={handleMarkAllRead}
                      className="text-[11px] text-brand-primary font-semibold hover:underline cursor-pointer"
                    >
                      Mark all read
                    </button>
                  )}
                </div>

                <div className="divide-y divide-brand-borderLight max-h-60 overflow-y-auto mt-2">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => handleNotificationClick(n.id)}
                      className={cn(
                        'py-2.5 px-2 rounded-lg cursor-pointer transition-colors',
                        n.unread ? 'bg-blue-50/50 hover:bg-blue-50/80' : 'hover:bg-brand-surface'
                      )}
                    >
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1.5 min-w-0">
                          {n.unread && (
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-primary flex-shrink-0" />
                          )}
                          <span
                            className={cn(
                              'truncate',
                              n.unread ? 'font-bold text-brand-dark' : 'font-medium text-brand-dark'
                            )}
                          >
                            {n.title}
                          </span>
                        </div>
                        <span className="text-[10px] text-brand-subtle flex-shrink-0 ml-2 font-mono">
                          {n.time}
                        </span>
                      </div>
                      <p className="text-[11px] text-brand-muted mt-0.5 line-clamp-2">{n.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-brand-border mt-2 text-center">
                  <Link
                    to="/reports"
                    onClick={close}
                    className="text-xs font-semibold text-brand-primary hover:underline"
                  >
                    View all in Reports Center
                  </Link>
                </div>
              </>
            )}
          </Dropdown>

          {/* Profile Dropdown */}
          <Dropdown
            align="right"
            width="w-[calc(100vw-1rem)] sm:w-56 max-w-xs"
            menuClassName="p-1.5"
            trigger={
              <button
                type="button"
                aria-label="User profile menu"
                className="flex items-center gap-1.5 p-1 rounded-lg hover:bg-brand-surface transition-colors cursor-pointer"
              >
                <UserAvatar name={user?.name || ''} size="sm" />
                <ChevronDown className="w-3.5 h-3.5 text-brand-muted hidden sm:block" />
              </button>
            }
          >
            {({ close }) => (
              <>
                <div className="px-3 py-2 border-b border-brand-border mb-1">
                  <p className="text-xs font-semibold text-brand-dark truncate">
                    {user?.name || '.'}
                  </p>
                  <p className="text-brand-muted text-[11px] truncate">
                    {user?.email || 'lead.trust@reviewguard.ai'}
                  </p>
                </div>
                <DropdownItem
                  icon={User}
                  onClick={() => {
                    close();
                    navigate('/settings');
                  }}
                >
                  Account Settings
                </DropdownItem>
                <DropdownItem
                  icon={LogOut}
                  danger
                  onClick={() => {
                    close();
                    logout();
                    showToast('You have been logged out.', 'info');
                    navigate('/login');
                  }}
                >
                  Sign Out
                </DropdownItem>
              </>
            )}
          </Dropdown>
        </div>
      </div>

      {/* Expandable Mobile Search Bar */}
      {mobileSearchOpen && (
        <div className="md:hidden pb-3 pt-1 border-t border-brand-border animate-slide-up">
          <SearchInput
            size="sm"
            autoFocus
            placeholder="Search reviews, products, signals..."
            value={searchValue}
            onChange={setSearchValue}
            onKeyDown={handleSearchKeyDown}
            onClear={() => setSearchValue('')}
          />
        </div>
      )}
    </header>
  );
}
export default Header;
