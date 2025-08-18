'use client';

interface HeaderProps {
  isMenuOpen: boolean;
  toggleMenu: () => void;
}

export default function Header({ isMenuOpen, toggleMenu }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
      <div className="flex justify-between items-center px-4 py-3">
        <div className="text-lg font-semibold text-gray-900 dark:text-white">
          QuickCaptionsAI
        </div>
        
        {/* Hamburger Menu Button */}
        <button
          onClick={toggleMenu}
          className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          aria-controls="hamburger-menu"
        >
          <div className="w-6 h-6 flex flex-col justify-center items-center">
            {/* Hamburger icon with animation */}
            <div className={`w-5 h-0.5 bg-gray-700 dark:bg-gray-300 rounded transition-all duration-300 ${
              isMenuOpen ? 'rotate-45 translate-y-1' : 'mb-1'
            }`} />
            <div className={`w-5 h-0.5 bg-gray-700 dark:bg-gray-300 rounded transition-all duration-300 ${
              isMenuOpen ? 'opacity-0' : 'mb-1'
            }`} />
            <div className={`w-5 h-0.5 bg-gray-700 dark:bg-gray-300 rounded transition-all duration-300 ${
              isMenuOpen ? '-rotate-45 -translate-y-1' : ''
            }`} />
          </div>
        </button>
      </div>
    </header>
  );
}
