import React, { useContext, useEffect, useState } from 'react';
import { authContext } from './pages/auth-context';
import { Link } from 'react-router-dom';
import { Card, Stack, Container, Spinner, Alert } from "react-bootstrap";
import { db } from './firebase';
import { collection, getDocs, query, where } from 'firebase/firestore';

const BookListView = () => {
  const [booksList, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  
  const { user } = useContext(authContext);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    const fetchBooks = async () => {
      try {
        const booksCollection = collection(db, 'Book');
        const q = query(booksCollection, where('uid', '==', user.uid));
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map(doc => ({
          ...doc.data(),
          id: doc.id,
        }));
        setBooks(data);
      } catch (err) {
        console.error("Error fetching books:", err);
        setError("Failed to load books. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [user]);

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" />
        <p>Loading books...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  return (
    <div className='body py-4'>
      <Container>
        <h2 className="mb-4 text-center">Books Read</h2>
        {booksList.length === 0 ? (
          <p>Your library is empty.</p>
        ) : (
          <Stack gap={3}>
            {booksList.map((book) => (
              <Card key={book.id} className="shadow-sm">
                <Card.Body>
                  <Card.Title>{book.title || "Untitled"}</Card.Title>
                  <Card.Text className="text-muted">
                    {book.author || "No Author Provided"}
                  </Card.Text>
                  <div className="d-flex gap-2">
                    <Link to={`/${book.id}`} className='btn btn-primary btn-sm'>View</Link>
                    <Link to={`/edit/${book.id}`} className='btn btn-secondary btn-sm'>Edit</Link>
                    <Link to={`/delete/${book.id}`} className='btn btn-outline-danger btn-sm'>Delete</Link>
                  </div>
                </Card.Body>
              </Card>
            ))}
          </Stack>
        )}
      </Container>
    </div>
  );
};

export default BookListView;

