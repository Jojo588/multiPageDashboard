import { Clock } from 'lucide-react'
import React, { useState } from 'react'

const NotificationDropDown = ({projects=[]}) => {

// Helper function to calculate time difference
function getTimeAgo(dateString) {
  const currentDate = new Date();
  const projectDate = new Date(dateString);
  const diffInMs = currentDate - projectDate;

  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
  const diffInMonths = Math.floor(diffInDays / 30);
  const diffInYears = Math.floor(diffInDays / 365);

  if (diffInDays < 1) return "Today";
  if (diffInDays === 1) return "1 day ago";
  if (diffInDays < 30) return `${diffInDays} days ago`;
  if (diffInMonths < 12) return `${diffInMonths} month${diffInMonths > 1 ? "s" : ""} ago`;
  return `${diffInYears} year${diffInYears > 1 ? "s" : ""} ago`;
}

    
  return (
    <div className='bg-gray-800 text-white fixed right-7 w-2/5 p-3 z-50 rounded-b-md animate-fade-in max-md:w-9/12 max-sm:w-11/12 max-sm:right-0'>
        <h1 className='capitalize font-semibold text-lg'>
            recent activity
        </h1>
        <h3 className='font-semibold text-gray-400 text-sm mb-3'>Lastest updates from your projects</h3>
        {[...projects]
            .sort((a, b) => new Date(b.dateCreated) - new Date(a.dateCreated)).slice(0,3).map((project,idx)=>{
            return(
                <div key={idx} className='flex items-center justify-between py-2 border-b mb-1 border-gray-600'>
                    <div className='flex items-center gap-2'>
                            <Clock
                                className={`p-1 rounded-md ${
                                    idx === 0
                                    ? "bg-green-500"
                                    : idx === 1
                                    ? "bg-yellow-500"
                                    : idx === 2
                                    ? "bg-red-500"
                                    : "bg-gray-400"
                                }`}
                                />
                        <h1 className='font-semibold'>{project.projectType}</h1>
                    </div>
                    <p>{getTimeAgo(project.dateCreated)}</p>
                </div>
            )

        })}

    </div>
  )
}

export default NotificationDropDown