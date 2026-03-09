import React, { useState, useEffect, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { SparklesIcon, PlusIcon, HomeIcon, InfoIcon, LogInIcon, LogOutIcon } from 'lucide-react';
import { useStories } from '@/context/useStories';
import { isAuthenticated, logoutUser, getCurrentUser } from '@/lib/localAuth';

export function Layout({ children }) {
  const { setIsDialogOpen } = useStories();
  const location = useLocation();
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(isAuthenticated());
  const [currentUser, setCurrentUser] = useState(getCurrentUser());

  const refreshAuth = useCallback(() => {
    setIsLoggedIn(isAuthenticated());
    setCurrentUser(getCurrentUser());
  }, []);

  // Re-check auth state on route changes
  useEffect(() => {
    refreshAuth();
  }, [location.pathname, refreshAuth]);

  // Listen for storage changes from other tabs
  useEffect(() => {
    window.addEventListener('storage', refreshAuth);
    return () => window.removeEventListener('storage', refreshAuth);
  }, [refreshAuth]);

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b-3 border-foreground bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link to="/home" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <span className="text-xl font-black tracking-tight uppercase font-['Space_Grotesk']">Many Stories</span>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link
                to="/home"
                className={`flex items-center gap-2 text-sm font-bold uppercase transition-colors hover:text-primary ${
                  isActive('/home') ? 'text-primary' : 'text-foreground'
                }`}
              >
                <HomeIcon className="h-4 w-4" />
                Home
              </Link>
              <Link
                to="/about"
                className={`flex items-center gap-2 text-sm font-bold uppercase transition-colors hover:text-primary ${
                  isActive('/about') ? 'text-primary' : 'text-foreground'
                }`}
              >
                <InfoIcon className="h-4 w-4" />
                About
              </Link>
              {!isLoggedIn || isAuthPage ? (
                <>
                  <Link
                    to="/login"
                    className={`flex items-center gap-2 text-sm font-bold uppercase transition-colors hover:text-primary ${
                      isActive('/login') ? 'text-primary' : 'text-foreground'
                    }`}
                  >
                    <LogInIcon className="h-4 w-4" />
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className={`flex items-center gap-2 text-sm font-bold uppercase transition-colors hover:text-primary ${
                      isActive('/signup') ? 'text-primary' : 'text-foreground'
                    }`}
                  >
                    <LogInIcon className="h-4 w-4" />
                    Sign up
                  </Link>
                </>
              ) : (
                <>
                  <span className="text-sm font-bold text-foreground uppercase">
                    {currentUser?.name}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 text-sm font-bold uppercase transition-colors hover:text-primary text-foreground"
                  >
                    <LogOutIcon className="h-4 w-4" />
                    Logout
                  </button>
                </>
              )}
            </nav>

            {isLoggedIn && !isAuthPage && (
              <Button onClick={() => setIsDialogOpen(true)} className="gap-2 bg-primary">
                <PlusIcon className="h-4 w-4" />
                <span className="hidden sm:inline">Add a New Story</span>
                <span className="sm:hidden">Add</span>
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t-3 border-foreground mt-auto bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Many Stories. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
