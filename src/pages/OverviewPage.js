import React from 'react'
import { DollarSign,Check, Folder, TrendingUp, Clock } from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

const OverviewPage = ({projects=[]}) => {


const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

const pieData = [
  { name: "MealMate", progress: 78 },
  { name: "FreshCart", progress: 23 },
  { name: "Smart Hub", progress: 100 },
  { name: "FitJourney", progress: 64 },
  { name: "MyDevSpace", progress: 100 },
];

const data = [
  { name: "MealMate", earnings: 1200 },
  { name: "FreshCart", earnings: 3500 },
  { name: "Smart Hub", earnings: 800 },
  { name: "FitJourney", earnings: 600 },
  { name: "MyDevSpace", earnings: 1000 },
  { name: "BrainBuzz", earnings: 450 },
  { name: "CityExplorer", earnings: 700 },
  { name: "StyleStudio", earnings: 2200 },
];

const tasks =[
  {
    taskType:'total earnings',
    icon: DollarSign,
    totals:`$ ${projects.reduce((sum, project) => {
            const amount = Number(project.amountMade.replace(/[^0-9.-]+/g, ""));
            return sum + amount;
          }, 0)}`,
    duration:"+12.5% from last month",
    perecentageIcreaseIcon: TrendingUp
  },
  {
    taskType:'active projects',
    icon: Folder,
    totals:`${projects.length}`,
    duration:"3 due this week"
  },
  {
    taskType:'compared tasks',
    icon: Check,
    totals:"48",
    duration:"This month"
  },
  {
    taskType:'tasks due',
    icon: Clock,
    totals:"7",
    duration:"Next 7 days"
  },
]


  return (
    <div className='m-4'>
        <div>
          <h1 className='text-2xl font-bold capitalize'>
            dashboard overview
          </h1>
          <h3 className='font-semibold text-gray-600'>
            Welcome back! Here's what is happening with your projects.
          </h3>
        </div>

        <div className='grid grid-cols-4 max-md:grid-cols-2 max-sm:grid-cols-1 gap-4 mt-4'>
          {tasks.map((task,idx)=>{
            const Icons = task.icon
            return(
              <div key={idx} className='border-gray-400 border-2 p-4 rounded-md'>
                <div className='flex justify-between items-center mb-4'>
                  <h3 className='capitalize font-semibold'>{task.taskType}</h3>
                  <Icons className='w-4 h-4 text-gray-700'/>
                </div>
                <h1 className='text-2xl font-bold'>{task.totals}</h1>
                <div className='flex gap-1 items-center'>
                  {task.perecentageIcreaseIcon && <task.perecentageIcreaseIcon className='w-4 h-4 inline text-green-500' />}
                <p className='text-sm text-gray-700'>{task.duration}</p>
                </div>

              </div>
            )
          })}
          <div className='border-gray-400 border-2 p-4 rounded-md col-span-2'>
            <h1 className='capitalize font-semibold'>monthly earnings</h1>
            <h3 className='font-semibold text-gray-600 text-sm'>Your earnings over the last 6 months</h3>
            <div className="w-full h-80 mt-5">
              <ResponsiveContainer>
                <BarChart data={data} margin={{ top: 20, right: 20, left: 0, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="earnings" fill="#3b82f6" radius={[8, 8, 0, 0]} className='cursor-pointer'/>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className='border-gray-400 border-2 p-4 rounded-md col-span-2'>
            <h1 className='capitalize font-semibold'>task distribution</h1>
            <h3 className='font-semibold text-gray-600 text-sm'>Breakdown of your work by type</h3>
                <div className="w-full h-80 mt-5">
                  <ResponsiveContainer>
                    <PieChart>
                      <Pie
                        data={pieData}
                        dataKey="progress"
                        nameKey="name"
                        outerRadius={100}
                        fill="#3b82f6"
                        label
                      
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} className='cursor-pointer' />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
          </div>
        </div>
    </div>
  )
}

export default OverviewPage