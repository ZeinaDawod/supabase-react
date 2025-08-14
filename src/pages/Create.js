import { useEffect,useState } from "react"
import supabase from "../config/supabaseClient"
import { useNavigate } from "react-router-dom"
const Create = () => {
   const navigate = useNavigate()

  const [fetchError,setfetchError]= useState(null)
       const [title,setTitle] =useState('')
        const [text,setText] =useState('')
         const [rating,setRating]=useState('')
         const handelsubmit=async(e)=>{
          if (!title || !text || !rating ){
            setfetchError('please input in this correctly ')
            return
          }
          const {data,error}=await supabase
        .from('Notes')
        .insert([{title,text,rating}])
         if(error)
        {
          setfetchError('please input in this correctly ')
        
        }
        if(data){
         
          setfetchError('The data correctly insert ')
           navigate('/')

        }


         }
  return (
    <div className="page create">
     <form onSubmit={handelsubmit}>
  <div class="form-group">
    <label for="title">Title : </label>
    <input type="text" class="form-control" id="title" aria-describedby="emailHelp" placeholder="Enter title" value={title}  onChange={(e)=>{setTitle(e.target.value)}}></input>
   
  </div>
  <div class="form-group">
    <label for="text">The Text : </label>
    <input type="text" class="form-control" id="text" placeholder="text" value={text}  onChange={(e)=>{setText(e.target.value)}}></input>
  </div>
  <div class="form-check">
    <label for="rating">The Rating : </label>
    <input type="number" class="form-control" id="rating" placeholder="rating" value={rating}  onChange={(e)=>{setRating(e.target.value)}}></input>
  </div>
  <button type="submit" class="btn btn-primary">Create New Note </button>
</form>
    </div>
  )
}

export default Create