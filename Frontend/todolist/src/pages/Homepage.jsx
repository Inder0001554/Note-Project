import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import RateLImitedUi from '../components/RateLImitedUi.jsx'
import axios from 'axios'
import toast from 'react-hot-toast'
import NoteCard from '../components/NoteCard.jsx'
import api from '../lib/axios.js'
import NotesNotFound from '../components/NotesNotFound.jsx'

const Homepage = () => {
  const [israteLImited, setisrateLimited] = useState(false)
  const [notes, setnotes] = useState([])
  const [loading, setloading] = useState(false)


  useEffect(()=>{
    const fetchNotes = async () => {
      try {
        setloading(true)
        const response = await api.get("/notes")
        const data = response.data
        setnotes(data);
        console.log(data)
      } catch (error) {
        console.log("error fetching data")
        if(error.response?.status === 429){
          setisrateLimited(true)
        }else{
          toast.error("Failed to Load notes")
        }
      }finally{
        setloading(false)
      }
    }
    fetchNotes()
  },[])

  return (
    <div className='min-h-screen'>
      <Navbar/>
      {israteLImited? <RateLImitedUi />:""}
      <div className='max-w-7xl mx-auto p-4 mt-6'>
        {loading && <div className="loading loading-spinner loading-xl mx-[50vw] h-[50vh]"></div>}

        {!loading && notes.length === 0 && !israteLImited && <NotesNotFound />}

        {!loading && notes.length > 0 && !israteLImited && (
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
              {notes.map((note) => (
                <NoteCard key={note._id} note={note} setNotes={setnotes}/>
              ))}
          </div>
        )}
      </div>
         </div>
  )
}

export default Homepage
