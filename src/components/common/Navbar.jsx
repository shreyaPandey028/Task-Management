import { Link } from 'react-router-dom';
import { CheckSquare2 } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="h-16 bg-white border-b border-gray-200 flex items-center sticky top-0 z-40 shadow-sm">
      <div className="w-full px-4 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
            <CheckSquare2 className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-lg font-bold text-gray-900">Task Keeper</h1>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
