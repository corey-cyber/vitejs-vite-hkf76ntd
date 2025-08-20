import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Plus, LayoutDashboard, Calendar, MessageSquare, Package, Compass, User, HelpCircle, LogOut, MoreHorizontal, Home, ChevronRight, X, ChevronDown } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  title: string;
  breadcrumbItems: Array<{ label: string; href?: string }>;
  showEmptyStates?: boolean;
  onToggleEmptyStates?: (show: boolean) => void;
  onShowAchievement?: () => void;
  onShowProductTour?: () => void;
  onShowProductTour?: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, title, breadcrumbItems, showEmptyStates = false, onToggleEmptyStates, onShowAchievement, onShowProductTour }) => {
  const location = useLocation();
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = React.useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = React.useState(false);

  const isActive = (path: string) => location.pathname === path;

  const toggleMobileDrawer = () => {
    setIsMobileDrawerOpen(!isMobileDrawerOpen);
  };

  const closeMobileDrawer = () => {
    setIsMobileDrawerOpen(false);
  };

  const toggleProfileDropdown = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  const closeProfileDropdown = () => {
    setIsProfileDropdownOpen(false);
  };

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.profile-dropdown')) {
        closeProfileDropdown();
      }
    };

    if (isProfileDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isProfileDropdownOpen]);
  return (
    <div className="grid grid-cols-[250px_1fr] h-screen lg:grid-cols-1 lg:grid-rows-1">
      {/* Desktop Sidebar */}
      <aside className="bg-black text-white p-5 font-tt-commons flex flex-col box-border sticky top-0 h-screen overflow-y-auto lg:hidden">
        <div className="mb-5">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 40" width="120" height="40" fill="white">
            <path d="M71.981 24.02c.812-1.441 1.579-3.482 1.579-5.263 0-1.78-.237-2.84-1.477-4.411-.858-1.1-2.008-2.291-3.632-2.291-4.353 0-10.24 7.213-11.571 14.005-1.861 2.381-4.309 4.792-8.854 6.453l3.688 1.48c1.58-.25 3.012-.93 5.831-3.05.429.72 1.105 1.31 2.11 1.91 1.24.76 3.01 1.15 4.826 1.23 9.71.55 18.079-16.036 19.274-21.598l-.766-5.132c-2.392 7.853-10.376 22.829-18.508 22.829-1.24 0-2.39-.34-3.304-.81.767-5.222 3.35-10.825 8.413-13.666.045.21.09.38.09.64.147 1.871-.575 4.112-1.815 6.113l4.116 1.57v-.01ZM35.384 12.775c.473-1.65.958-3.051 1.15-3.861l-4.308-1.701-1.196 3.941 4.354 1.611v.01Zm43.86 20.958c2.921-5.682 6.27-9.163 11.008-13.785l-2.538 7.633c-.147.47-1.477 4.672-1.477 4.792l5.266 1.99c4.636-2.63 5.831-4.031 8.177-7.172L96.477 26c-1.816 2.04-2.966 2.97-5.12 4.621l.62-1.78 1.917-5.433c.474-1.4 1.624-4.451 1.918-5.172l-7.32-2.84c-1.15 1.15-2.537 2.63-4.883 5.131l4.443-14.976-4.116-1.61c-4.308 14.515-5.83 20.708-8.515 28.43l3.823 1.361Zm-38.988.04c2.864-5.732 6.79-9.884 11.007-13.835l-3.631 10.994c-.147.47-.282 1.06-.339 1.36l3.925 1.441c.767-2.54 1.534-4.241 2.053-5.772L56 20.328c.474-1.36.62-1.57.767-2.12l-7.274-2.802-4.884 5.132 2.538-7.553-4.015-1.53c-2.2 5.001-11.008 15.786-18.18 20.368l3.586 1.57c2.966-1.02 8.323-6.322 11.436-10.394-1.004 2.761-2.628 5.983-3.587 9.254l3.88 1.53-.011-.01Zm-11.718-.38 5.639-16.126c.192-.59.237-.85.428-1.4l-4.353-1.651-5.549 15.656c-.236.68-.383 1.31-.53 1.78l4.354 1.741h.01ZM12.422 21.51c1.048-4.072 2.154-7.974 3.248-11.885 2.39-2.711 5.075-4.372 8.086-5.732.147.38.192.85.237 1.53.237 6.963-4.5 15.106-11.571 16.076v.01ZM9.173 34.194c.767-2.882 1.478-6.113 2.2-8.784.665.13 1.297.17 1.962.17 8.233 0 15.406-9.634 15.113-17.477-.09-1.99-.62-3.351-2.245-5.302-1.477-1.95-2.582-2.5-4.071-2.5-1.342 0-2.628.42-4.207 1.48L13.335 0c-.53 1.91-1.297 4.032-1.917 6.112-4.884 3.992-8.515 9.674-9.902 13.026-.858 2.04-1.106 2.84-1.196 3.35L4.572 24.1c1.004-2.802 2.154-5.473 4.071-8.314-.282 1.15-.665 2.381-1.105 3.902-.959 3.651-1.534 6.112-2.684 10.144-.192.68-.429 1.87-.575 2.54l4.883 1.822h.011Z"></path>
          </svg>
        </div>
        
        <button className="flex items-center gap-2 w-full h-[38px] bg-pinch-red text-white border-none rounded-full text-sm font-tt-commons cursor-pointer px-4 mb-5 transition-colors duration-200 hover:bg-pinch-red-dark active:bg-pinch-red-darker">
          <Plus size={16} />
          Book an Appointment
        </button>
        
        <div className="border-b border-gray-600 pb-2 mb-5"></div>
        
        <nav className="flex-1">
          <ul className="list-none p-0 m-0">
            <li className="my-2.5">
              <Link 
                to="/" 
                className={`no-underline font-tt-commons flex items-center gap-3 h-[38px] px-4 rounded-lg transition-all duration-200 ${
                  isActive('/') ? 'bg-white text-black rounded-full' : 'text-white hover:bg-white/10'
                }`}
              >
                <LayoutDashboard size={16} />
                Dashboard
              </Link>
            </li>
            <li className="my-2.5">
              <Link 
                to="/my-schedule" 
                className={`no-underline font-tt-commons flex items-center gap-3 h-[38px] px-4 rounded-lg transition-all duration-200 ${
                  isActive('/my-schedule') ? 'bg-white text-black rounded-full' : 'text-white hover:bg-white/10'
                }`}
              >
                <Calendar size={16} />
                My Schedule
              </Link>
            </li>
            <li className="my-2.5">
              <Link 
                to="/messages" 
                className={`no-underline font-tt-commons flex items-center gap-3 h-[38px] px-4 rounded-lg transition-all duration-200 ${
                  isActive('/messages') ? 'bg-white text-black rounded-full' : 'text-white hover:bg-white/10'
                }`}
              >
                <MessageSquare size={16} />
                Messages
              </Link>
            </li>
            <li className="my-2.5">
              <Link 
                to="/products-supplies" 
                className={`no-underline font-tt-commons flex items-center gap-3 h-[38px] px-4 rounded-lg transition-all duration-200 ${
                  isActive('/products-supplies') ? 'bg-white text-black rounded-full' : 'text-white hover:bg-white/10'
                }`}
              >
                <Package size={16} />
                Products & Supplies
              </Link>
            </li>
            <li className="my-2.5">
              <Link 
                to="/explore-pinch" 
                className={`no-underline font-tt-commons flex items-center gap-3 h-[38px] px-4 rounded-lg transition-all duration-200 ${
                  isActive('/explore-pinch') ? 'bg-white text-black rounded-full' : 'text-white hover:bg-white/10'
                }`}
              >
                <Compass size={16} />
                Explore Pinch
              </Link>
            </li>
          </ul>
        </nav>
          
        <nav className="mt-auto">
          {onToggleEmptyStates && (
            <div className="mb-4 p-3 border-t border-gray-600 pt-4">
              <div className="flex items-center justify-between">
                <span className="font-tt-commons text-sm text-white">Show Empty States</span>
                <button
                  onClick={() => onToggleEmptyStates(!showEmptyStates)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none ${
                    showEmptyStates ? 'bg-pinch-red' : 'bg-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                      showEmptyStates ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          )}
        </nav>
        
        <div className="mt-4 p-3 border-t border-gray-600 pt-4">
          <button
            onClick={onShowAchievement}
            className="w-full bg-yellow-600 text-white border-none rounded-lg py-2 px-4 font-tt-commons text-sm font-semibold cursor-pointer transition-colors duration-200 hover:bg-yellow-700 active:bg-yellow-700"
          >
            Show Achievement
          </button>
          <button
            onClick={onShowProductTour}
            className="w-full bg-blue-600 text-white border-none rounded-lg py-2 px-4 font-tt-commons text-sm font-semibold cursor-pointer transition-colors duration-200 hover:bg-blue-700 active:bg-blue-700 mt-2"
          >
            Show Product Tour
          </button>
        </div>
      </aside>

      <main className="flex flex-col font-tt-commons overflow-y-auto h-screen">
        <header className="bg-white p-5 px-[42px] border-b border-pinch-border lg:px-5">
          <div className="flex justify-between items-start gap-4">
            <div className="flex flex-col gap-2 flex-1">
              <div className="flex items-center gap-2 font-tt-commons text-sm">
                <Link to="/" className="text-gray-600 no-underline flex items-center transition-colors duration-200 hover:text-black">
                  <Home size={14} />
                </Link>
                {breadcrumbItems.map((item, index) => (
                  <React.Fragment key={index}>
                    <ChevronRight size={14} className="text-gray-400" />
                    {item.href ? (
                      <Link to={item.href} className="text-black">
                        {item.label}
                      </Link>
                    ) : (
                      <span className="text-black">{item.label}</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
              <h1 className="font-tt-commons font-normal text-4xl m-0 text-black lg:text-3xl lg:whitespace-nowrap lg:overflow-hidden lg:text-ellipsis">{title}</h1>
            </div>
            
            {/* Desktop Profile Section */}
            <div className="lg:hidden relative profile-dropdown">
              <button
                onClick={toggleProfileDropdown}
                className="flex items-center gap-3 p-3 rounded-lg transition-all duration-200 bg-transparent border-none cursor-pointer text-black hover:bg-pinch-beige"
              >
                <img 
                  src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop&crop=face" 
                  alt="Sarah Johnson" 
                  className="w-10 h-10 rounded-full object-cover border border-gray-300" 
                />
                <div className="flex flex-col">
                  <span className="font-tt-commons font-medium text-black text-left">Sarah Johnson</span>
                  <span className="font-tt-commons text-sm text-gray-600">sarah@bookpinch.com</span>
                </div>
                <ChevronDown 
                  size={16} 
                  className={`text-gray-600 transition-transform duration-200 ${isProfileDropdownOpen ? 'rotate-180' : ''}`} 
                />
              </button>
              
              {/* Dropdown Menu */}
              {isProfileDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-pinch-border rounded-lg shadow-lg z-50">
                  <div className="py-2">
                    <Link
                      to="/my-account"
                      onClick={closeProfileDropdown}
                      className="flex items-center gap-3 px-4 py-3 text-black no-underline hover:bg-gray-50 transition-colors duration-200"
                    >
                      <User size={16} />
                      <span className="font-tt-commons">My Account</span>
                    </Link>
                    <Link
                      to="/help"
                      onClick={closeProfileDropdown}
                      className="flex items-center gap-3 px-4 py-3 text-black no-underline hover:bg-gray-50 transition-colors duration-200"
                    >
                      <HelpCircle size={16} />
                      <span className="font-tt-commons">Help</span>
                    </Link>
                    <Link
                      to="/sign-out"
                      onClick={closeProfileDropdown}
                      className="flex items-center gap-3 px-4 py-3 text-black no-underline hover:bg-gray-50 transition-colors duration-200"
                    >
                      <LogOut size={16} />
                      <span className="font-tt-commons">Sign Out</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="p-6 px-12 lg:p-5">
          {children}
        </div>
      </main>

      {/* Mobile Navigation */}
      <nav className="hidden fixed bottom-0 left-0 right-0 bg-black p-0 z-[1000] lg:flex">
        <Link to="/" className={`flex flex-col items-center justify-center flex-1 py-4 px-1 no-underline text-white text-xs font-tt-commons border-none bg-none cursor-pointer transition-colors duration-200 border-t-4 border-transparent hover:text-pinch-red ${isActive('/') ? 'text-pinch-red border-t-pinch-red' : ''}`}>
          <LayoutDashboard size={20} />
          <span className="mt-1">Dashboard</span>
        </Link>
        <Link to="/my-schedule" className={`flex flex-col items-center justify-center flex-1 py-4 px-1 no-underline text-white text-xs font-tt-commons border-none bg-none cursor-pointer transition-colors duration-200 border-t-4 border-transparent hover:text-pinch-red ${isActive('/my-schedule') ? 'text-pinch-red border-t-pinch-red' : ''}`}>
          <Calendar size={20} />
          <span className="mt-1">My Schedule</span>
        </Link>
        <Link to="/messages" className={`flex flex-col items-center justify-center flex-1 py-4 px-1 no-underline text-white text-xs font-tt-commons border-none bg-none cursor-pointer transition-colors duration-200 border-t-4 border-transparent hover:text-pinch-red ${isActive('/messages') ? 'text-pinch-red border-t-pinch-red' : ''}`}>
          <MessageSquare size={20} />
          <span className="mt-1">Messages</span>
        </Link>
        <button className="flex flex-col items-center justify-center flex-1 py-4 px-1 text-white text-xs font-tt-commons border-none bg-none cursor-pointer transition-colors duration-200 border-t-4 border-transparent hover:text-pinch-red" onClick={toggleMobileDrawer}>
          <MoreHorizontal size={20} />
          <span className="mt-1">More</span>
        </button>
      </nav>

      {/* Mobile More Drawer Overlay */}
      {isMobileDrawerOpen && (
        <div className="block fixed top-0 left-0 right-0 bottom-0 bg-black/50 z-[2000]" onClick={closeMobileDrawer}>
          <div className="absolute bottom-0 left-0 right-0 bg-black text-white p-5 rounded-t-[20px] max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-5">
              <div>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 40" width="120" height="40" fill="white">
                  <path d="M71.981 24.02c.812-1.441 1.579-3.482 1.579-5.263 0-1.78-.237-2.84-1.477-4.411-.858-1.1-2.008-2.291-3.632-2.291-4.353 0-10.24 7.213-11.571 14.005-1.861 2.381-4.309 4.792-8.854 6.453l3.688 1.48c1.58-.25 3.012-.93 5.831-3.05.429.72 1.105 1.31 2.11 1.91 1.24.76 3.01 1.15 4.826 1.23 9.71.55 18.079-16.036 19.274-21.598l-.766-5.132c-2.392 7.853-10.376 22.829-18.508 22.829-1.24 0-2.39-.34-3.304-.81.767-5.222 3.35-10.825 8.413-13.666.045.21.09.38.09.64.147 1.871-.575 4.112-1.815 6.113l4.116 1.57v-.01ZM35.384 12.775c.473-1.65.958-3.051 1.15-3.861l-4.308-1.701-1.196 3.941 4.354 1.611v.01Zm43.86 20.958c2.921-5.682 6.27-9.163 11.008-13.785l-2.538 7.633c-.147.47-1.477 4.672-1.477 4.792l5.266 1.99c4.636-2.63 5.831-4.031 8.177-7.172L96.477 26c-1.816 2.04-2.966 2.97-5.12 4.621l.62-1.78 1.917-5.433c.474-1.4 1.624-4.451 1.918-5.172l-7.32-2.84c-1.15 1.15-2.537 2.63-4.883 5.131l4.443-14.976-4.116-1.61c-4.308 14.515-5.83 20.708-8.515 28.43l3.823 1.361Zm-38.988.04c2.864-5.732 6.79-9.884 11.007-13.835l-3.631 10.994c-.147.47-.282 1.06-.339 1.36l3.925 1.441c.767-2.54 1.534-4.241 2.053-5.772L56 20.328c.474-1.36.62-1.57.767-2.12l-7.274-2.802-4.884 5.132 2.538-7.553-4.015-1.53c-2.2 5.001-11.008 15.786-18.18 20.368l3.586 1.57c2.966-1.02 8.323-6.322 11.436-10.394-1.004 2.761-2.628 5.983-3.587 9.254l3.88 1.53-.011-.01Zm-11.718-.38 5.639-16.126c.192-.59.237-.85.428-1.4l-4.353-1.651-5.549 15.656c-.236.68-.383 1.31-.53 1.78l4.354 1.741h.01ZM12.422 21.51c1.048-4.072 2.154-7.974 3.248-11.885 2.39-2.711 5.075-4.372 8.086-5.732.147.38.192.85.237 1.53.237 6.963-4.5 15.106-11.571 16.076v.01ZM9.173 34.194c.767-2.882 1.478-6.113 2.2-8.784.665.13 1.297.17 1.962.17 8.233 0 15.406-9.634 15.113-17.477-.09-1.99-.62-3.351-2.245-5.302-1.477-1.95-2.582-2.5-4.071-2.5-1.342 0-2.628.42-4.207 1.48L13.335 0c-.53 1.91-1.297 4.032-1.917 6.112-4.884 3.992-8.515 9.674-9.902 13.026-.858 2.04-1.106 2.84-1.196 3.35L4.572 24.1c1.004-2.802 2.154-5.473 4.071-8.314-.282 1.15-.665 2.381-1.105 3.902-.959 3.651-1.534 6.112-2.684 10.144-.192.68-.429 1.87-.575 2.54l4.883 1.822h.011Z"></path>
                </svg>
              </div>
              <button className="bg-none border-none text-white cursor-pointer p-1" onClick={closeMobileDrawer}>
                <X size={24} />
              </button>
            </div>
            
            <button className="flex items-center gap-2 w-full h-[38px] bg-pinch-red text-white border-none rounded-full text-sm font-tt-commons cursor-pointer px-4 mb-5 transition-colors duration-200 hover:bg-pinch-red-dark">
              <Plus size={16} />
              Book an Appointment
            </button>
            
            <nav className="flex flex-col gap-2.5">
              <Link 
                to="/explore-pinch" 
                className={`no-underline font-tt-commons flex items-center gap-3 h-[38px] px-4 rounded-lg transition-all duration-200 ${
                  isActive('/explore-pinch') ? 'bg-white text-black rounded-full' : 'text-white hover:bg-white/10'
                }`}
                onClick={closeMobileDrawer}
              >
                <Compass size={16} />
                Explore Pinch
              </Link>
              <Link 
                to="/products-supplies" 
                className={`no-underline font-tt-commons flex items-center gap-3 h-[38px] px-4 rounded-lg transition-all duration-200 ${
                  isActive('/products-supplies') ? 'bg-white text-black rounded-full' : 'text-white hover:bg-white/10'
                }`}
                onClick={closeMobileDrawer}
              >
                <Package size={16} />
                Products & Supplies
              </Link>
              <Link 
                to="/my-account" 
                className={`no-underline font-tt-commons flex items-center gap-3 h-[38px] px-4 rounded-lg transition-all duration-200 ${
                  isActive('/my-account') ? 'bg-white text-black rounded-full' : 'text-white hover:bg-white/10'
                }`}
                onClick={closeMobileDrawer}
              >
                <img 
                  src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=24&h=24&fit=crop&crop=face" 
                  alt="Sarah Johnson" 
                  className="w-6 h-6 rounded-full object-cover border border-gray-300" 
                />
                <div className="flex flex-col">
                  <span className="font-tt-commons font-medium text-sm">Sarah Johnson</span>
                  <span className="font-tt-commons text-xs text-gray-400">sarah@bookpinch.com</span>
                </div>
              </Link>
              <Link 
                to="/help" 
                className={`no-underline font-tt-commons flex items-center gap-3 h-[38px] px-4 rounded-lg transition-all duration-200 ${
                  isActive('/help') ? 'bg-white text-black rounded-full' : 'text-white hover:bg-white/10'
                }`}
                onClick={closeMobileDrawer}
              >
                <HelpCircle size={16} />
                Help
              </Link>
              <Link 
                to="/sign-out" 
                className={`no-underline font-tt-commons flex items-center gap-3 h-[38px] px-4 rounded-lg transition-all duration-200 ${
                  isActive('/sign-out') ? 'bg-white text-black rounded-full' : 'text-white hover:bg-white/10'
                }`}
                onClick={closeMobileDrawer}
              >
                <LogOut size={16} />
                Sign Out
              </Link>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
};

export default Layout;