import { Search, Bell, Menu } from 'lucide-react'
import React, { useEffect, useRef, useState } from 'react'
import NotificationDropDown from './NotificationDropDown'

const Header = ({ projects, setShowSidebar, menuRef }) => {
  const [showDropDown, setShowDropDown] = useState(false);
  const bellRef = useRef(null);
  const dropDownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropDownRef.current &&
        !dropDownRef.current.contains(e.target) &&
        bellRef.current &&
        !bellRef.current.contains(e.target)
      ) {
        setShowDropDown(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);


  return (
    <>
      <div className="sticky top-0 w-full z-30 flex gap-5 items-center bg-gray-800 text-white p-3">
        <div className="flex items-center justify-between flex-1">
          {/* menu button */}
          <div ref={menuRef}>
          <Menu
            className="w-7 h-7 lg:hidden cursor-pointer transition-all duration-300 hover:scale-110"
            onClick={() => {
            setShowSidebar((prev) => !prev);
          }} />
          </div>
          {/* Search Bar */}
          <div className="flex items-center gap-2 border px-2 rounded w-3/5 max-lg:w-3/5">
            <Search className="w-4 h-4" />
            <input
              type="text"
              placeholder="Search..."
              className="p-1 border-none rounded bg-gray-800 focus:outline-none w-full"
            />
          </div>

          {/* Notification Icon */}
          <div
            ref={bellRef}
            className="cursor-pointer hover:scale-110 transition-all duration-300"
            onClick={() => setShowDropDown((prev) => !prev)}
          >
            <Bell className="w-9 h-9" />
          </div>
        </div>
      </div>

      {showDropDown && (
        <div ref={dropDownRef}>
          <NotificationDropDown projects={projects} />
        </div>
      )}
    </>
  );
};

export default Header;
