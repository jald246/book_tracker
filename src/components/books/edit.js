import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../firebase"; 

const BookEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const [rating, setRating] = useState('');

  useEffect(() => {
    if (id) {
      const fetchData = async () => {
        const docRef = doc(db, "Book", id); 
        const snapshot = await getDoc(docRef);
        if (snapshot.exists()) {
          const data = snapshot.data();
          setTitle(data.title || "");
          setAuthor(data.author || "");
          setDescription(data.description || "");
          setRating(data.rating || "");
        } else {
          console.error("Book not found");
        }
      };
      fetchData().catch((error) => console.error("Error fetching:", error));
    }
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const docRef = doc(db, "Book", id);
      await updateDoc(docRef, {
        title: title,
        author: author,
        description: description,
        rating: rating,
      });
      console.log("Book updated successfully!");
      navigate("/"); 
    } catch (error) {
      console.error("Error updating book: ", error);
    }
  };

  return (
    <div>
      <form onSubmit={handleUpdate}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
        />
        <textarea
          name="description"
          value={description}
          placeholder="Write description here"
          rows={10}
          cols={50}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <input
          type="number"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          step={0.5}
          min={0.5}
          max={5}
          placeholder="Rating #/5"
          required
          />
        <button type="submit" className="btn btn-primary">Submit Changes</button>
        <button  onClick={() => navigate('/')} type="cancel" className="btn btn-outline-danger btn-sm">Cancel</button>
      </form>
    </div>
  );
};

export default BookEdit;

