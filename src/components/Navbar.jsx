
import { FaBars, FaIdCard, FaRegUserCircle, FaTimes } from "react-icons/fa";


const Navbar = ({ activePage, onPageChange, isMenuOpen, onToggleMenu, userId }) => (
  <nav className="fixed top-0 left-0 w-full z-50 bg-white shadow-md rounded-b-xl">
    <div className="container mx-auto px-4 py-4 flex justify-between items-center">
      <div className="flex items-center space-x-2">
        <FaIdCard className="text-blue-600 w-8 h-8" />
        <h1 className="text-2xl font-extrabold text-gray-800">DigiVault</h1>
      </div>
      <div className="md:hidden">
        <button onClick={onToggleMenu} className="text-gray-600 focus:outline-none">
          {isMenuOpen ? <FaTimes className="w-6 h-6" /> : <FaBars className="w-6 h-6" />}
        </button>
      </div>
      <ul className={`fixed top-0 left-0 w-full h-full bg-white flex flex-col items-center justify-center space-y-8 text-xl transition-transform transform ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:flex md:flex-row md:space-y-0 md:space-x-8 md:translate-x-0 md:h-auto`}>
        <li className="md:hidden absolute top-4 right-4">
          <button onClick={onToggleMenu} className="text-gray-600 focus:outline-none">
            <FaTimes className="w-6 h-6" />
          </button>
        </li>
        <li>
          <button
            onClick={() => onPageChange('home')}
            className={`font-semibold transition-colors duration-200 hover:text-blue-600 ${activePage === 'home' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'}`}
          >
            Home
          </button>
        </li>
        <li>
          <button
            onClick={() => onPageChange('profile')}
            className={`font-semibold transition-colors duration-200 hover:text-blue-600 ${activePage === 'profile' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'}`}
          >
            My Documents
          </button>
        </li>
      </ul>
      <div className="hidden md:flex items-center space-x-2">
        <FaRegUserCircle className="text-gray-500 w-8 h-8" />
        <span className="text-sm font-medium text-gray-700 truncate w-24">
          User ID: {userId ? userId.substring(0, 8) + '...' : 'Loading...'}
        </span>
      </div>
    </div>
  </nav>
);
export default Navbar;