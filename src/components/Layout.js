import React,{useEffect, useRef} from 'react'
import Slidebar from './Slidebar'
import Header from './Header'
import { Outlet } from 'react-router-dom'


const Layout = ({profilePic, formDetails,projects,showSidebar,setShowSidebar}) => {
  const menuRef = useRef(null);
  const dropDownRef = useRef(null);


  useEffect(
    ()=>{
        const handleClickOutsideforMenu = (e) => {
      if (
        dropDownRef.current &&
        !dropDownRef.current.contains(e.target) &&
        menuRef.current &&
        !menuRef.current.contains(e.target)
      ) {
        setShowSidebar(false);
      }
    };

    document.addEventListener('click', handleClickOutsideforMenu);
    return () => document.removeEventListener('click', handleClickOutsideforMenu);

    },[setShowSidebar])

    useEffect(() => {
  if (showSidebar) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = 'auto';
  }
}, [showSidebar]);


  return (
    <div className={`flex h-screen ${showSidebar && " overflow-hidden"}`} >
      <div ref={dropDownRef}
        className="max-lg:z-50"
      >
        <Slidebar
          profilePic={profilePic}
          formDetails={formDetails}
          showSidebar={showSidebar}
          setShowSidebar={setShowSidebar}
          
        />
        </div>
        <main className={`flex-1 overflow-x-auto ${showSidebar && "max-lg:absolute max-lg:w-full"}`}>
            <Header
              projects={projects}
              setShowSidebar={setShowSidebar}
              menuRef={menuRef}
           />
            <Outlet />
        </main>
    </div>
  )
}

export default Layout