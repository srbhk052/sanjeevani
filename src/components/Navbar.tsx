import { Link, useLocation } from 'react-router-dom';
import { Heart, Activity } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Patient', path: '/patient' },
    { name: 'Donor', path: '/donor' },
    { name: 'Hospital', path: '/hospital' },
  ];

  return (
    <nav className="bg-card border-b border-card-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="p-2 bg-primary rounded-lg group-hover:scale-110 transition-transform">
              <Heart className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-primary">Sanjeevani</h1>
              <p className="text-xs text-secondary -mt-1">Healthcare System</p>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`px-4 py-2 rounded-lg transition-all font-medium ${
                  location.pathname === item.path
                    ? 'bg-primary text-primary-foreground shadow-lg'
                    : 'text-secondary hover:bg-secondary-light hover:text-foreground'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Activity className="h-6 w-6 text-primary" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;