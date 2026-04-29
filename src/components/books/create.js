"use client";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { authContext } from "../pages/auth-context";

const CreateBook = () => {
  
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const [rating, setRating] = useState('');

  const { user } = useContext(authContext);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    
    try {
      
      const docRef = await addDoc(collection(db, "Book"), {
        title: title,
        author: author,
        description: description,
        rating: rating,
        uid: user.uid
      });
      console.log('Document writte with ID: ', docRef.id)
      alert("Book successfully added!"); 
      navigate('/');
      
      setTitle("");
      setAuthor("");
      setDescription("");
      setRating("");
    } catch (error) {
      console.error("Error adding book: ", error);
    }
  };
  

  return (
    <form onSubmit={submit}>
      <input 
        type="text" 
        value={title} 
        onChange={(e) => setTitle(e.target.value)} 
        placeholder="Title" 
        required 
      />
      <input 
        type="text" 
        value={author} 
        onChange={(e) => setAuthor(e.target.value)} 
        placeholder="Author" 
        required 
      />
      <textarea 
        type="text" 
        value={description} 
        onChange={(e) => setDescription(e.target.value)} 
        placeholder="Description" 
        required 
      />
      <input
        type="number"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
        step={0.5}
        min={0.5}
        max={5}
        placeholder="Rating #/10"
        required
        />
      <button type="submit" className="btn btn-primary">Add Book</button>
      <button  onClick={() => navigate('/')} type="cancel" className="btn btn-outline-danger btn-sm">Cancel</button>
    </form>
  );
};

export default CreateBook;

