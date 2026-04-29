import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc, deleteDoc } from 'firebase/firestore'; 
import { db } from '../firebase'; 

const BookDelete = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");

  useEffect(() => {
    const fetchBook = async () => {
      if (id) {
        try {
          const docRef = doc(db, "Book", id);
          const snapshot = await getDoc(docRef);
          if (snapshot.exists()) {
            const data = snapshot.data();
            setTitle(data.title || "");
          } else {
            console.error("Book not found");
          }
        } catch (error) {
          console.error("Error fetching:", error);
        }
      }
    };
    fetchBook();
  }, [id]);

  const handleDelete = async (e) => {
    e.preventDefault();
    try {
      const docRef = doc(db, "Book", id);
      
      await deleteDoc(docRef); 
      console.log("Book deleted successfully!");
      navigate('/');
    } catch (error) {
      console.error("Error deleting book:", error);
    }
  };

  return (
    <div className='text-center'>
      <h2>Are you sure you want to delete this book?</h2>
      <br/>
      <p><b>{title}</b></p>
      <br/>
      <button onClick={handleDelete} className='btn btn-outline-danger btn-sm'>Confirm Delete</button>
      <button  onClick={() => navigate('/')} type="cancel" className="btn btn-outline-danger btn-sm">Cancel</button>
    </div>
  );
};

export default BookDelete;
