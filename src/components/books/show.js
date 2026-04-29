import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';
import { Card, Container, Spinner } from "react-bootstrap";


const BookView = () => {
    const { id } = useParams();
    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBook = async () => {
            try {
                setLoading(true);
                const docRef = doc(db, 'Book', id);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    setBook({ ...docSnap.data(), id: docSnap.id });
                } else {
                    setBook(null);
                }
            } catch (error) {
                console.error("Error fetching book:", error);
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchBook();
    }, [id]);

    if (loading) {
        return (
            <Container className="text-center mt-5">
                <Spinner animation="border" />
            </Container>
        );
    }

    if (!book) return <Container className="mt-5">Book not found.</Container>;

    return (
        <Container className="mt-4">
            <Card>
                <Card.Body>
                    <Card.Title className='title'><b>Title: </b>{book.title}</Card.Title>
                    <Card.Subtitle className="mb-2">
                        <b>Author: </b>{book.author}
                    </Card.Subtitle>
                    <Card.Text>
                        <b>Description: </b>{book.description}
                    </Card.Text>
                     <Card.Text>
                        <b> Rating: </b>{book.rating}
                    </Card.Text>
                    <div className="d-flex gap-2">
                      <Link to={`/edit/${book.id}`} className='btn btn-secondary btn-sm'>Edit</Link>
                      <Link to={`/delete/${book.id}`} className='btn btn-outline-danger btn-sm'>Delete</Link>
                    </div>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default BookView;


