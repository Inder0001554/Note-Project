import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import api from '../lib/axios.js'
import toast from 'react-hot-toast'
import { LoaderIcon, Trash2Icon, ArrowLeftIcon } from 'lucide-react'

const Notedetails = () => {

  const [note, setNote] = useState([])
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  
  const navigate = useNavigate() 

  const {id} = useParams()

  useEffect(() => {
    const fetchNote = async () => {
      try {
        setLoading(true)
        const res = await api.get(`/notes/${id}`)
        setNote(res.data)
      } catch (error) {
        console.log("Error in fetching note", error)
        toast.error("Failed to fetch the note")
      }finally{
       setLoading(false)
      }
    }
    fetchNote()
  },[id])

  const handleDelete = async () => {
    if(!window.confirm("Are you sure you want to delete this note")) return;

    try {
      await api.delete(`/notes/${id}`)
      toast.success("Note deleted")
      navigate("/")
    } catch (error) {
      console.log("Error deleting the note", error)
      toast.error("Failed to delete note")
    }
  }

  const handleSave = async () => {
     if(!note.title.trim() || !note.content.trim()) {
        toast.error("Please add a title or content")
        return
     }
     setSaving(true)
     try {
      await api.put(`/notes/${id}`, note)
      toast.success("Note updated successfully");
      navigate("/")
     } catch (error) {
      console.log("Error saving the note", error)
      toast.error("Failed to update the note")
     }finally{
      setSaving(false)
     }
  }


  if(loading){
    return (
      <div className='min-h-screen bg-base-200 flex items-center justify-center'>
      <LoaderIcon className='animate-spin size-10'/>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-base-200'>
      <div className='container mx-auto px-4 py-8'>
        <div className='flex items-center justify-evenly mb-6'>
         <Link to="/" className='btn btn-ghost'>
         <ArrowLeftIcon className="h-5 w-5" />
          Back to notes
         </Link>
         <button onClick={handleDelete} className='btn btn-error btn-outline'>
          <Trash2Icon classNameh-5 w-5 />
         </button>
        </div>
        <div className="card bg-base-200">
          <div className="card-body">
            <div className="form-control mb-4 mx-auto flex flex-col">
              <label className="label">
                <span className="label-text mb-1">Title</span>
              </label>
              <input type="text" 
              className="input border-none outline-1 w-[25vw]" 
              placeholder='Note Title'
              value={note.title}
              onChange={(e) => setNote({...note, title: e.target.value})}
              />
            </div>
              
            <div className="form-control mx-auto mb-4 w-[25vw] flex flex-col">
                <label className="label">
                  <span className='label-text mb-1'>Content</span>
                </label>
                <textarea value={note.content}
                placeholder='Write your note here'
                 className="textarea border-none outline-1"
                 onChange={(e) => setNote({...note, content: e.target.value})}
                 >
                 </textarea>
              </div>

              <div className="card-actions justify-around">
                <button onClick={handleSave} className='btn btn-primary' disabled={saving}>
                 {saving ? "saving..." : "Save Changes"}
                </button>
              </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Notedetails