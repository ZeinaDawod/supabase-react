import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from "react"
import supabase from "../config/supabaseClient"
const Update = () => {
   const { id } = useParams()
  const navigate = useNavigate()
   const [title,setTitle] =useState('')
        const [text,setText] =useState('')
         const [rating,setRating]=useState('')
         const [fetchError,setfetchError]= useState(null)
         const handleSubmit=async(e)=>{
            e.preventDefault()
if (!text||!title||!rating){
  setfetchError('please input write')
  return 
}
const {data,error} = await supabase
       .from('Notes')
       .update({title,text,rating})
        .eq('id',id)

        if(error){
 setfetchError('please input write')
 console.log('zeina')
}
if (data){
  setfetchError(null)
   navigate('/')
 
}

         }
  useEffect(()=>{
    const fetchnote =async()=>{
      const {data,error}= await supabase
       .from('Notes')
        .select()
        .eq('id',id)
        .single()
if(error){
 navigate('/', { replace: true })
}
if (data){
  setTitle(data.title)
  setText(data.text)
  setRating(data.rating)
}

    }
    fetchnote()
  },[id,navigate])

  
  return (
    
    <div className="page update">
      <h2>Update - {id}</h2>
      <form onSubmit={handleSubmit} >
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
  <button type="submit" class="btn btn-primary">Update The Note </button>
</form>
    </div>
  )
}

export default Update