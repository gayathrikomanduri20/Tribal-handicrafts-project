import React from 'react';
import { User } from '../App';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ShoppingCart, User as UserIcon, Home, Package, Users, Settings } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from './ui/dropdown-menu';

interface NavbarProps {
  user: User | null;
  cartItemCount: number;
  onNavigate: (view: string) => void;
  onLogout: () => void;
}

export function Navbar({ user, cartItemCount, onNavigate, onLogout }: NavbarProps) {
  const getDashboardRoute = () => {
    if (!user) return '';
    return `${user.role}-dashboard`;
  };

  return (
    <nav className="bg-white border-b-2 border-amber-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer" 
            onClick={() => onNavigate('home')}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center mr-3">
              <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1H5C3.89 1 3 1.89 3 3V19C3 20.1 3.9 21 5 21H11V19H5V3H13V9H21Z"/>
              </svg>
            </div>
            <div>
              <h1 className="text-xl text-amber-800 tracking-tight">TribalCrafts</h1>
              <p className="text-xs text-amber-600">Authentic Heritage</p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => onNavigate('home')}
              className="text-amber-700 hover:text-amber-900 flex items-center space-x-1 transition-colors"
            >
              <Home className="w-4 h-4" />
              <span>Home</span>
            </button>
            
            <button
              onClick={() => onNavigate('products')}
              className="text-amber-700 hover:text-amber-900 flex items-center space-x-1 transition-colors"
            >
              <Package className="w-4 h-4" />
              <span>Products</span>
            </button>

            {user?.role === 'customer' && (
              <button
                onClick={() => onNavigate('cart')}
                className="text-amber-700 hover:text-amber-900 flex items-center space-x-1 transition-colors relative"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Cart</span>
                {cartItemCount > 0 && (
                  <Badge className="absolute -top-2 -right-3 bg-orange-500 text-white text-xs">
                    {cartItemCount}
                  </Badge>
                )}
              </button>
            )}
          </div>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center space-x-2 text-amber-700">
                    <UserIcon className="w-4 h-4" />
                    <span className="hidden sm:inline">{user.name}</span>
                    <Badge variant="secondary" className="text-xs capitalize">
                      {user.role.replace('_', ' ')}
                    </Badge>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem onClick={() => onNavigate(getDashboardRoute())}>
                    <Settings className="w-4 h-4 mr-2" />
                    Dashboard
                  </DropdownMenuItem>
                  
                  {user.role === 'customer' && (
                    <DropdownMenuItem onClick={() => onNavigate('customer-dashboard')}>
                      <Users className="w-4 h-4 mr-2" />
                      My Orders
                    </DropdownMenuItem>
                  )}
                  
                  <DropdownMenuSeparator />
                  
                  <DropdownMenuItem onClick={onLogout}>
                    <span className="text-red-600">Logout</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center space-x-2">
                <Button 
                  variant="ghost" 
                  onClick={() => onNavigate('login')}
                  className="text-amber-700 hover:text-amber-900"
                >
                  Login
                </Button>
                <Button 
                  onClick={() => onNavigate('register')}
                  className="bg-amber-600 hover:bg-amber-700 text-white"
                >
                  Sign Up
                </Button>
              </div>
            )}

            {/* Mobile Cart Icon */}
            {user?.role === 'customer' && (
              <button
                onClick={() => onNavigate('cart')}
                className="md:hidden text-amber-700 hover:text-amber-900 relative"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartItemCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs">
                    {cartItemCount}
                  </Badge>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}