import React from 'react';
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import SignIn from './components/pages/signIn';
import { authContext } from './components/pages/auth-context';
import { useContext } from 'react';

import CreateBook from './components/books/create';
import BookListView from './components/booklist';
import BookView from './components/books/show';
import BookEdit from './components/books/edit';
import NavBar from './components/temps.js/navbar';
import BookDelete from './components/books/delete';

function App() {
  const { user } = useContext(authContext);

  if(!user) {
    return <SignIn />;
  }
  
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<BookListView />} />
        <Route path="/create" element={<CreateBook />} />
        <Route path="/:id" element={<BookView />} />
        <Route path="/edit/:id" element={<BookEdit />} />
        <Route path="/delete/:id" element={<BookDelete />} />
      </Routes>
    </Router>
  );
}

export default App;
