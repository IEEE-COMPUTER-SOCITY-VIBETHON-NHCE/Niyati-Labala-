import { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router';
import { 
  Home, 
  Compass, 
  MessageCircle, 
  Users, 
  Calendar as CalendarIcon, 
  Settings,
  Bell,
  Menu,
  X,
  Sparkles
} from 'lucide-react';
import { Button } from './ui/button';

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hide layout on onboarding
  const isOnboarding = location.pathname === '/';

  const navItems = [
    { path: '/dashboard', icon: Home, label: 'Dashboard' },
    { path: '/discovery', icon: Compass, label: 'Discover' },
    { path: '/hobbies', icon: Sparkles, label: 'Hobbies' },
    { path: '/messages', icon: MessageCircle, label: 'Messages' },
    { path: '/teams', icon: Users, label: 'Teams' },
    { path: '/calendar', icon: CalendarIcon, label: 'Calendar' },
  ];

  if (isOnboarding) {
    return <Outlet />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <button
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#1E3A8A] to-[#6366F1] flex items-center justify-center">
                <span className="text-white font-semibold">SC</span>
              </div>
              <h1 className="hidden sm:block text-xl text-[#1E3A8A]">Smart Campus</h1>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path || 
                              (item.path === '/hobbies' && location.pathname.startsWith('/hobbies/'));
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-[#E0E7FF] text-[#1E3A8A]'
                      : 'text-muted-foreground hover:bg-muted'
                  }`}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative">
              <Bell size={20} />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-[#F59E0B]" />
            </Button>
            <Button variant="ghost" size="icon">
              <Settings size={20} />
            </Button>
            <div className="hidden sm:flex items-center gap-2 ml-2 pl-2 border-l border-border">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#1E3A8A] to-[#6366F1] flex items-center justify-center text-white">
                <span>JD</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden border-t border-border bg-white">
            <div className="container mx-auto px-4 py-4 space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path || 
                                (item.path === '/hobbies' && location.pathname.startsWith('/hobbies/'));
                return (
                  <button
                    key={item.path}
                    onClick={() => {
                      navigate(item.path);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-[#E0E7FF] text-[#1E3A8A]'
                        : 'text-muted-foreground hover:bg-muted'
                    }`}
                  >
                    <Icon size={20} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main>
        <Outlet />
      </main>
    </div>
  );
}