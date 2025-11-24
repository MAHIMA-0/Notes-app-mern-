import {useState,useEffect} from 'react';
import axios from 'axios';



function App(){
  const[text,setText]=useState("");
  const[notes,setNotes]=useState([]);
  const[editText,setEditText]=useState("");
  const[editId,setEditId]=useState("");

  // eslint-disable-next-line react-hooks/immutability
  useEffect(()=>{fetchNotes();},[]);

  const fetchNotes=async()=>{
    const res=await axios.get("http:localhost:5000/notes");
    setNotes(res.data);
  }

  const addNote=async()=>{
    await axios.post("http://localhost:5000/notes",{text});
    await fetchNotes();
    setText("");
  }

  const editNote=(note)=>{
    setEditText(note._text);
    setEditId(note._id);  
  }

  const saveEdit=async(id)=>{
    await axios.put(`http://localhost:5000/notes/${id}`,{text:editText},{new:true});
    fetchNotes();
    setEditText("");
    setEditId("");
  }

  const cancel=()=>{
    setEditText("");
    setEditId("");
  }

  const deleteNote=async(id)=>{
    await axios.delete(`http://localhost:5000/notes/${id}`);
    fetchNotes();

  }



  return(
    <>
    <h1>NOTES APP!!!</h1>
    <input type="text" value={text} onChange={(e)=>setText(e.target.value)}/>
    <button onClick={()=>addNote()}>Add</button>

    {notes.map((note)=>(
      <li key={note._id}>
        {editId ? (
          <>
          <input type="text" value={editText} onChange={(e)=>setEditText(e.target.value)}/>
          <button onClick={()=>saveEdit()}>SAVE</button>
          <button onClick={()=>cancel()}>CANCEL EDIT</button>
          </>
        ):(
          <>
          {note.text}
          <button onClick={()=>editNote(note)}>EDIT</button>
          <button onClick={()=>deleteNote(note._id)}>DELETE</button>
          </>
        )}
      </li>
    ))}
    </>

  )
}
export default App;