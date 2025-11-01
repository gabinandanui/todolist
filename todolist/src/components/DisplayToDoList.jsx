import React from 'react'

const DisplayToDoList = ({ list, handleDelete }) => {
  const baseClasses = "py-3 px-4 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-transparent text-white focus:outline-hidden disabled:opacity-50 disabled:pointer-events-none";
  const colorClasses = {
    low: "bg-teal-500 hover:bg-teal-600 focus:bg-teal-600",
    medium: "bg-blue-600 hover:bg-blue-700 focus:bg-blue-700",
    critical: "bg-red-500 hover:bg-red-600 focus:bg-red-600",
    high: "bg-yellow-500 hover:bg-yellow-600 focus:bg-yellow-600",
  };
  return (
    <div className='mt-10'>
      <h1>Todo List</h1>
      <ul >
        {list.map((item, i, arr) => {
          return <li className='flex items-center' key={i}> {item.task} <p className='px-1'> {item.user}</p> <span className={`${baseClasses} ${colorClasses[item.priority.toLowerCase()]}`}>{item.priority}</span><button
            className="flex items-center p-0 bg-red-500 text-white rounded hover:bg-red-600 ml-auto"
            onClick={()=> handleDelete(item.id)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-6 h-6 m-1"
            >
              <path
                fillRule="evenodd"
                d="M9 3a1 1 0 00-.894.553L7.382 5H5a1 1 0 000 2h14a1 1 0 100-2h-2.382l-.724-1.447A1 1 0 0015 3H9zm-4 6a1 1 0 011 1v9a2 2 0 002 2h6a2 2 0 002-2v-9a1 1 0 112 0v9a4 4 0 01-4 4H9a4 4 0 01-4-4V10a1 1 0 011-1z"
                clipRule="evenodd"
              />
            </svg>
          </button>
          </li>
        })}
      </ul>
    </div>
  )
}

export default DisplayToDoList