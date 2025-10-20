import React from 'react'
import { Calendar, MoreVertical } from 'lucide-react';

const ProjectsPage = ({projects=[]}) => {


  const progressColor = (progress) => {
    const p = Number(progress);
    if (p === 100) return 'bg-green-600';
    if (p < 100 && p >= 70) return 'bg-green-400';
    if (p < 70 && p >= 50) return 'bg-yellow-400';
    if (p < 50 && p >= 30) return 'bg-orange-500';
    if (p < 30 && p > 10) return 'bg-red-400';
    if (p <= 10) return 'bg-red-700';
    return 'bg-gray-300';
  };


  return (
    <div className='m-4'>
      <div className='my-4 flex justify-between items-center'>
        <div>
          <h1 className='text-2xl font-bold capitalize'>
            Projects
          </h1>
          <h3 className='font-semibold text-gray-600'>
            Manage and track all your client projects
          </h3>
        </div>
        <button className=' cursor-pointer bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-all duration-300 capitalize'>
          + new project
        </button>
      </div>
<div className='grid grid-cols-3 gap-5 max-md:grid-cols-1'>
  {projects.map((project,idx)=>{
    return(
      <div key={idx} className='border-gray-400 border-2 p-4 rounded-md'>
        <div className='flex justify-between items-center'>
        <h1 className='font-bold capitalize text-lg'>{project.projectType}</h1>
        <MoreVertical className='transition-all duration-300 cursor-pointer hover:scale-110' />
        </div>
        <h3 className='font-semibold text-gray-600 text-sm mb-4'>{project.projectName}</h3>
        <p className='text-gray-900 mb-4'>{project.description}</p>
        <div className='flex justify-between capitalize font-semibold'>
        <label htmlFor='progression' className='text-gray-700'>progress</label>
        <p>{project.progress}%</p>
        </div>

        <progress
          value={project.progress}
          max="100"
          className="w-full h-3 rounded-lg [&::-webkit-progress-bar]:bg-gray-200 [&::-webkit-progress-bar]:rounded-lg [&::-webkit-progress-value]:bg-blue-500 [&::-webkit-progress-value]:rounded-lg [&::-moz-progress-bar]:bg-blue-500"
        ></progress>

        <div className={`${progressColor(project.progress)} w-16 h-7 rounded-xl`}></div>
        <div className='flex justify-between mt-3 border-t-2 border-gray-400 p-1 font-semibold text-gray-700'>
          <div className='flex items-center gap-1'>
            <Calendar />
            <p>{project.dateCreated}</p>
          </div>
          <h3>{project.amountMade}</h3>
        </div>


        </div>

    )
  })}
</div>





    </div>
  )
}

export default ProjectsPage