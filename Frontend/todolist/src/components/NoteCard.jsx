import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { PenSquareIcon, Trash2Icon } from "lucide-react"
import  {formatDate}  from '../lib/utils.js'
import api from '../lib/axios.js'
import toast from 'react-hot-toast'

const NoteCard = (props, key) => {

  const handleDelete = async (e, _id) => {
    e.preventDefault() // get rid of the navigation behaviour
    if(!window.confirm("Are you Sure to delete this note")) return;
    try {
      await api.delete(`/notes/${_id}`)
      props.setNotes((prev) => prev.filter((note) => note._id !== _id))
      toast.success("Note deleted successfully");
    } catch (error) {
      console.log("Error in handleDelete", error)
    }
  };

  return (
  <Link to={`/note/${props.note._id}`}
 className='card bg-base-100 hover:shadow-lg transition-all duration-200
  border-t-4 border-solid border-gray-600'
  >
    <div key={key} className='card-body'>
      <h3 className='card-title text-base-content'>{props.note.title}</h3>
      <p>{props.note.content}</p>
      <div className='card-actions justify-between items-center mt-4'>
        <span className='text-sm text-base-content'>
                      {formatDate(new Date(props.note.createdAt))}
        </span>
        <div className='flex items-center gap-1'>
                      <PenSquareIcon className="size-4 hover:text-[blue]"/>
                      <button onClick={(e) => handleDelete(e, props.note._id)} className='btn btn-ghost btn-xs text-error'>
            <Trash2Icon className='size-4 '/>
         </button>
        </div>
      </div>
    </div>
    </Link>
  )
}

export default NoteCard
