import supabase from "../config/supabaseClient"
import { useEffect,useState } from "react"
import NotesCard from "../components/NotesCard"
const Home = () => {
  const [fetchError,setfetchError]=useState(null)
     const [notes,setnotes]=useState(null)
     const [order,setOrder]=useState('rating')
     useEffect(()=>{
      const fetchnotes = async()=>{
        const {data, error}= await supabase
        .from('Notes')
        .select()
        .order(order,{ascending: true})
        if(error)
        {
          setfetchError('could no data fetched')
          setnotes(null)
          console.log(error)
          console.log('maher')
        }
        if(data){
          setnotes(data)
          setfetchError(null)
           console.log(data) // اطبع البيانات لترى
          console.log('zeina')
        }

      }
      fetchnotes() 
     },[order])
  return (
    
    <div className="page home">
      <h2>Home</h2>
     
      {fetchError && (<p>{fetchError}</p>)}
      {notes && (
         <div className="notes">
           <div className="order-by">
          <p>Order By :
          </p>
          <button onClick={()=>setOrder('created_at')}>Time Created </button>
           <button onClick={()=>setOrder('title')}>Title </button>
            <button onClick={()=>setOrder('rating')}>Rating  </button>
            {order}
        </div>
      <div className="note-grid">
       
            {notes.map(note => (
              <NotesCard key={note.id} note={note} />
            ))}
          </div>
      </div>
      )}
    </div>
  )
}

export default Home