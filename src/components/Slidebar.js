import React from 'react'
import { LayoutDashboard, FolderKanban, User } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const Slidebar = ({profilePic, formDetails, showSidebar, setShowSidebar}) => {
  const navigation = [
    { name: "Overview", href: "/", icon: LayoutDashboard },
    { name: "Projects", href: "/projects", icon: FolderKanban },
    { name: "Profile", href: "/profile-settings", icon: User },
  ]

  return (
    <aside className={`w-64 bg-gray-200 border-r border-gray-400 flex flex-col h-screen ${showSidebar?'max-lg:block':'max-lg:hidden'} max-lg:flex max-lg:z-50 max-lg:animate-slideOut`}>
              {/* Logo */}
      <div className="flex items-center px-5 bg-gray-800 text-white ">
        <div className='py-4'>
        <span className="p-2 text-white text-lg uppercase bg-blue-500 font-bold rounded-md mr-2">
          FL
        </span>
        <span className="font-semibold text-lg">FreelancePro</span>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 p-5">
        {navigation.map((navLink, idx) => {
          const Icon = navLink.icon
          return (
            <NavLink
              to={navLink.href}
              key={idx}
              onClick={() => setShowSidebar(false)}
              className={({ isActive }) =>
                `flex items-center gap-2 mb-2 p-2 rounded-md transition-colors ${
                  isActive
                    ? "bg-gray-600 text-gray-50"
                    : "hover:bg-gray-400 hover:text-gray-50"
                }`
              }
            >
              <Icon className="h-5 w-5" />
              {navLink.name}
            </NavLink>
          )
        })}
      </div>

      {/* User Info at Bottom */}
      <div className="border-t border-gray-400 bg-gray-100">
        <div className="flex items-center gap-3 p-4">
          <img
            src={profilePic}
            alt="user profile"
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <p className="font-bold capitalize">{formDetails.fullName===''?"no name":formDetails.fullName}</p>
            <p className="text-sm text-gray-600 lowercase">{formDetails.email===""?"no email":formDetails.email}</p>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Slidebar
