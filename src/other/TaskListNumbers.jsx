import React from 'react'

const TaskListNumbers = ({data}) => {
  return (
    <div className='flex justify-between gap-5 mt-10 screen'>
        <div className='w-[45%] rounded-xl bg-red-400 py-6 px-9'>
            <h2 className='text-3xl font-medium'>{data.taskCount.newTask}</h2>
            <h3 className='text-xl font-semibold'>New Task</h3>
        </div>
        <div className='w-[45%] rounded-xl bg-blue-400 py-6 px-9'>
            <h2 className='text-3xl font-medium'>{data.taskCount.completed}</h2>
            <h3 className='text-xl font-semibold'>Completed Task</h3>
        </div>
        <div className='w-[45%] rounded-xl bg-green-400 py-6 px-9'>
            <h2 className='text-3xl font-medium'>{data.taskCount.active}</h2>
            <h3 className='text-xl font-semibold'>Accept Task</h3>
        </div>
        <div className='w-[45%] rounded-xl bg-yellow-400 py-6 px-9'>
            <h2 className='text-3xl font-medium'>{data.taskCount.failed}</h2>
            <h3 className='text-xl font-semibold'>Failed Task</h3>
        </div>
    </div>
  )
}

export default TaskListNumbers