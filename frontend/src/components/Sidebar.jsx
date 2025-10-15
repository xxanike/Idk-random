import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Search, Compass, MessageCircle, Heart, PlusSquare, User, Menu, LogOut } from 'lucide-react';
import CreatePostModal from './CreatePostModal';

const Sidebar = () => {
  const location = useLocation();
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/search', icon: Search, label: 'Search' },
    { path: '/explore', icon: Compass, label: 'Explore' },
    { path: '/reels', icon: PlusSquare, label: 'Reels' },
    { path: '/messages', icon: MessageCircle, label: 'Messages' },
    { path: '/notifications', icon: Heart, label: 'Notifications' },
    { path: '/profile', icon: User, label: 'Profile' }
  ];

  return (
    <>
      <div className="hidden md:flex fixed left-0 top-0 h-screen w-64 border-r border-gray-200 bg-white flex-col justify-between z-10">
        <div className="flex flex-col">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center">
                <span className="text-white font-bold text-xl">L</span>
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Lunexa</h1>
            </div>
          </div>

          <nav className="flex-1 px-3 py-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-4 px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-50 to-pink-50 text-purple-600 font-semibold'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon className={`w-6 h-6 ${isActive ? 'stroke-[2.5]' : ''}`} />
                  <span className="text-base">{item.label}</span>
                </Link>
              );
            })}

            <button
              onClick={() => setIsCreateOpen(true)}
              className="flex items-center space-x-4 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 transition-all duration-200 w-full"
            >
              <PlusSquare className="w-6 h-6" />
              <span className="text-base">Create</span>
            </button>
          </nav>
        </div>

        <div className="p-3">
          <button className="flex items-center space-x-4 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 transition-all duration-200 w-full">
            <Menu className="w-6 h-6" />
            <span className="text-base">More</span>
          </button>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
        <div className="flex justify-around items-center py-2 px-4">
          <Link to="/" className={location.pathname === '/' ? 'text-purple-600' : 'text-gray-700'}>
            <Home className="w-6 h-6" />
          </Link>
          <Link to="/search" className={location.pathname === '/search' ? 'text-purple-600' : 'text-gray-700'}>
            <Search className="w-6 h-6" />
          </Link>
          <button onClick={() => setIsCreateOpen(true)} className="text-gray-700">
            <PlusSquare className="w-6 h-6" />
          </button>
          <Link to="/explore" className={location.pathname === '/explore' ? 'text-purple-600' : 'text-gray-700'}>
            <Compass className="w-6 h-6" />
          </Link>
          <Link to="/profile" className={location.pathname === '/profile' ? 'text-purple-600' : 'text-gray-700'}>
            <User className="w-6 h-6" />
          </Link>
        </div>
      </div>

      <CreatePostModal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} />
    </>
  );
};

export default Sidebar;