import { ArrowLeftIcon } from 'lucide-react'
import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import api from '../lib/axios.js'


const Createpage = () => {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
   e.preventDefault()
   if(!title.trim() || !content.trim()){
    toast.error("All fields are required",{
      duration: 1000,
    })
    return;
   }
   setLoading(true)
   try {
    await api.post("/notes", {
      title, 
      content
    })
    toast.success("Note created successfully!")
    navigate("/")
   } catch (error) {
    console.log("Error creating note", error)
    if(error.response.status === 429){
      toast.error("Slow down you're creating notes too fast", {
        duration: 1000,
        icon: "✋"
      })
    }else{
      toast.error("Failed to create note")
    }
    
   }finally{
    setLoading(false)
   }
  }
  return (
    <div className='min-h-screen bg-base-200'>
    <div className='container mx-auto px-4 py-8'>
      <div className='max-w-[50vw] mx-auto'>
        <Link to={"/"} className='btn btn-ghost mb-6'>
        <ArrowLeftIcon className='size-5'/>
        Back to Notes
        </Link>

        <div className='card bg-base-100'>
          <div className='card-body'>
            <h2 className='card-title text-2xl mb-4 text-black'>Create new Note</h2>
            <form onSubmit={handleSubmit}>
                <div className='form-control mb-4 flex flex-col'>
                 <label className='label'>
                    <span className='label-text text-black mb-1'>Title</span>
                 </label>
                 <input onChange={(e) => setTitle(e.target.value)} type="text" placeholder='Note Title' className='input border-0 outline-1' value={title} />
              </div>
              <div className='form-control mb-4 flex flex-col
              '>
                <label className='label'>
                  <span className='label-text text-black mb-1'>Content</span>
                </label>
                <textarea onChange={(e) => setContent(e.target.value)} value={content} className='textarea border-none outline-1 h-32' placeholder='Write your note here...'></textarea>
              </div>
              <div className='card-actions justify-end'>
                <button type='submit
                ' className='btn btn-primary' disabled={loading}>
                    {loading ? "Creating..." : "create Note"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
    </div>
  )
}

export default Createpage
