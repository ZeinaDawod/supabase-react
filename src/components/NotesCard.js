import { Link } from "react-router-dom"
import supabase from "../config/supabaseClient"
const NotesCard = ({ note }) => {
  const handelDelete =async ()=>{
    const {data,error} = await supabase
           .from('Notes')
           .delete()
            .eq('id',note.id)
            
    

  }
  return (
    <div className="note-card">
      <h3>{note.title}</h3>
      <p>{note.text}</p>
      <div className="rating">{note.rating}</div>
      <div className="buttons">
       <Link to={'/'+ note.id}> 
       <i className="material-icons"> edit </i></Link>
     <i className="material-icons" onClick={handelDelete}>delete</i> </div>
    </div>
  )
}

export default NotesCard