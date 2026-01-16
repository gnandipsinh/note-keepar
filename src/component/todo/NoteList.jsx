import React, { useContext } from 'react'
import { TodoContext } from '../../context/TodoContext'
import { CheckCircleIcon, CheckIcon, MapPinIcon, PencilSquareIcon, TrashIcon, XMarkIcon } from '@heroicons/react/16/solid'
import { RiHeartFill, RiPushpin2Fill } from "@remixicon/react";
import ImagePicker from './ImagePicker';
import { getFormattedDate } from '../../utils/dateUtils';

const NoteList = () => {

  const { list, handleDelete, editTask, changeStatus, updateBackgroundImage, openPickerId, setOpenPickerId,openDropdownId, setOpenDropdownId} = useContext(TodoContext)
  return (
    <>
      <div className='grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 mx-5 mt-5 gap-3 ' >
        {
          list.map((ele) => (
            
            <div key={ele.id} className='rounded-md group  mt-5  shadow bg-gray-300 shadow-gray-600 p-3 relative'
            
              style={{
                backgroundImage: ele.backgroundImage ? `url(${ele.backgroundImage})` : undefined,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }} >

              <h4 className='font-bold text-[21px] '>{ele.note}</h4>
              <p className="text-sm  text-gray-900 mb-1 absolute bottom-0 end-0">{getFormattedDate()}</p>
              <p onClick={() => changeStatus(ele.id)} className={ele.status ? 'bg-green-100 text-green-800 my-1 text-xs font-medium w-25 py-1 px-2 rounded-sm dark:bg-green-900 dark:text-green-300' : 'bg-red-100 text-red-800 w-[40%]  text-xs my-1 font-medium   me-2 py-1 px-2 rounded-sm dark:bg-red-900 dark:text-red-300'}>{
                ele.status ? <span className='flex'><CheckIcon className='size-4'/>Complete</span> : <span className='flex'><XMarkIcon className='size-4'/>Not Complite</span>
              }</p>

              {
                ele.newinput &&
                <p className='text-[18px]'>
                  {ele.newinput }
                </p>
              }

              {/*{ele.todos &&  (
                      <ul  className="list-disc ml-6 mt-2 text-sm text-gray-600">
                        {ele.todos.map((todo, idx) => (
                          <li key={idx}>{todo}</li>
                        ))}
                      </ul>
                  )}*/}

              {/* 
          {ele.todos && (
            <ul className="list-disc ml-1 mt-2 text-sm text-gray-600">
              {ele.todos.map((todo, idx) => (
                <li key={idx} className="flex items-center space-x-1">
                  <input type="checkbox" id={`todo-${idx}`} className="form-checkbox" />
                  <label htmlFor={`todo-${idx}`} className="ml-1">{todo}</label>
                </li>
              ))}
            </ul>
          )} */}

              {ele.todos && (
                <ul className="list-disc ml-1 mt-3 text-[18px] text-gray-700">
                  {ele.todos.map((todo, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id={`todo-${ele.id}-${index}`}
                        className="peer"
                      />
                      <label
                        htmlFor={`todo-${ele.id}-${index}`}
                        className="ml-1 peer-checked:line-through peer-checked:text-gray-400"
                      >
                        {todo}
                      </label>
                    </li>
                  ))}
                </ul>
              )}

            

              <div className='absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity duration-300 '>

                <button
      onClick={() =>
        setOpenDropdownId(openDropdownId === ele.id ? null : ele.id)
      }
      className="rounded-full px-2  border bg-gray-100 font-bold hover:bg-gray-200"
    >
      ⋮
    </button>

{openDropdownId === ele.id && (
      <div className="absolute left-3 top-2 mt-2 w-36 bg-gray-700 p-2 rounded-2xl dark:bg-gray-700  shadow z-20">
        <ul className="text-sm text-gray-800 dark:text-gray-200">
          <li>
        
            <button
      onClick={() => handleDelete(ele.id)}
      className='rounded-full p-1 px-5 ml-5 mt-2 flex  border bg-gray-100 hover:bg-gray-200'
    >
      <TrashIcon className="w-5 h-5 text-red-500" />Delete
    </button>
          </li>
          <li>
            
            <button
      onClick={() => editTask(ele)}
      className='rounded-full p-1 border px-5 ml-5 mt-2 flex bg-gray-100 hover:bg-gray-200'
    >
      <PencilSquareIcon className="w-5 h-5 text-blue-500" />Update
    </button>
          </li>
          <li>
          
             <button
      onClick={() => setOpenPickerId(openPickerId === ele.id ? null : ele.id)}
      className='rounded-full p-1 border  px-5 ml-5 mt-2 flex bg-gray-100 hover:bg-gray-200 text-sm'
    >
      🎨Bg
    </button>
          </li>
        </ul>
      </div>
    )}

   
  </div>
              {openPickerId === ele.id && (
              <ImagePicker ele={ele} updateBackgroundImage={updateBackgroundImage} />
            )}

            </div>


          ))
        }
      </div>
    </>
  )
}

export default NoteList