import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Calendar, Menu, X, User, LogOut, Settings, Home, Image } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';

const Navbar: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsUserMenuOpen(false);
  };

  const getDashboardLink = () => {
    if (user?.role === 'admin') return '/admin';
    if (user?.role === 'organizer') return '/organizer';
    return '/dashboard';
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-red-100 text-red-800';
      case 'organizer': return 'bg-emerald-100 text-emerald-800';
      case 'participant': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-lg z-50 border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg group-hover:shadow-lg transition-all">
              <Calendar className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              EventSphere
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            <Button asChild variant="ghost" className="text-gray-700 hover:text-blue-600">
              <Link to="/">
                <Home className="h-4 w-4 mr-2" />
                Home
              </Link>
            </Button>
            <Button asChild variant="ghost" className="text-gray-700 hover:text-blue-600">
              <Link to="/events">Events</Link>
            </Button>
            <Button asChild variant="ghost" className="text-gray-700 hover:text-blue-600">
              <Link to="/gallery">
                <Image className="h-4 w-4 mr-2" />
                Gallery
              </Link>
            </Button>
            <Button asChild variant="ghost" className="text-gray-700 hover:text-blue-600">
              <Link to="/about">About</Link>
            </Button>
            <Button asChild variant="ghost" className="text-gray-700 hover:text-blue-600">
              <Link to="/contact">Contact</Link>
            </Button>
          </div>

          {/* User Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold">
                      {user?.fullName.split(' ').map(n => n[0]).join('').toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="text-left">
                    <div className="text-sm font-medium text-gray-900">{user?.fullName}</div>
                    <Badge className={`text-xs ${getRoleBadgeColor(user?.role || '')}`}>
                      {user?.role}
                    </Badge>
                  </div>
                </button>
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border py-2 z-50">
                    <div className="px-4 py-2 border-b">
                      <p className="text-sm font-medium text-gray-900">{user?.fullName}</p>
                      <p className="text-xs text-gray-500">{user?.email}</p>
                    </div>
                    <Button
                      asChild
                      variant="ghost"
                      className="w-full justify-start px-4 py-2 text-sm"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      <Link to={getDashboardLink()}>
                        <Settings className="h-4 w-4 mr-2" />
                        Dashboard
                      </Link>
                    </Button>
                    <Button
                      variant="ghost"
                      className="w-full justify-start px-4 py-2 text-sm text-red-600 hover:text-red-700 hover:bg-red-50"
                      onClick={handleLogout}
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </Button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Button asChild variant="ghost">
                  <Link to="/login">Login</Link>
                </Button>
                <Button asChild className="shadow-md hover:shadow-lg">
                  <Link to="/register">Register</Link>
                </Button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 bg-white/95 backdrop-blur-md">
            <div className="flex flex-col space-y-2">
              <Button
                asChild
                variant="ghost"
                className="justify-start"
                onClick={() => setIsMenuOpen(false)}
              >
                <Link to="/">
                  <Home className="h-4 w-4 mr-2" />
                  Home
                </Link>
              </Button>
              <Button
                asChild
                variant="ghost"
                className="justify-start"
                onClick={() => setIsMenuOpen(false)}
              >
                <Link to="/events">Events</Link>
              </Button>
              <Button
                asChild
                variant="ghost"
                className="justify-start"
                onClick={() => setIsMenuOpen(false)}
              >
                <Link to="/gallery">
                  <Image className="h-4 w-4 mr-2" />
                  Gallery
                </Link>
              </Button>
              <Button
                asChild
                variant="ghost"
                className="justify-start"
                onClick={() => setIsMenuOpen(false)}
              >
                <Link to="/about">About</Link>
              </Button>
              <Button
                asChild
                variant="ghost"
                className="justify-start"
                onClick={() => setIsMenuOpen(false)}
              >
                <Link to="/contact">Contact</Link>
              </Button>
              
              {isAuthenticated ? (
                <div className="pt-4 border-t border-gray-200 space-y-2">
                  <div className="flex items-center space-x-3 px-3 py-2">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold">
                        {user?.fullName.split(' ').map(n => n[0]).join('').toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-sm font-medium text-gray-900">{user?.fullName}</div>
                      <Badge className={`text-xs ${getRoleBadgeColor(user?.role || '')}`}>
                        {user?.role}
                      </Badge>
                    </div>
                  </div>
                  <Button
                    asChild
                    variant="ghost"
                    className="justify-start"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Link to={getDashboardLink()}>
                      <Settings className="h-4 w-4 mr-2" />
                      Dashboard
                    </Link>
                  </Button>
                  <Button
                    variant="ghost"
                    className="justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
                    onClick={handleLogout}
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </Button>
                </div>
              ) : (
                <div className="pt-4 border-t border-gray-200 space-y-2">
                  <Button
                    asChild
                    variant="ghost"
                    className="justify-start"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Link to="/login">Login</Link>
                  </Button>
                  <Button
                    asChild
                    className="justify-start"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Link to="/register">Register</Link>
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;