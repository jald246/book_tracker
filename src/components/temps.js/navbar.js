import React, { useContext } from 'react'; // 1. Import useContext
import { Container, Nav, Navbar } from 'react-bootstrap';
import { authContext } from '../pages/auth-context'; 

const NavBar = () => {
  const { user, loading, logout } = useContext(authContext);

  return (
    <Navbar expand='lg' variant='dark' bg='dark' className='shadow-sm py-3'>
      <div className="container flex items-center justify-between">
        <Container>
          <Navbar.Toggle aria-controls="navbar-nav" />
          <Navbar.Collapse id='navbar-nav'>
            <Nav className='ms-auto'>
               {user && !loading && (
                <div className="flex items-center gap-2 text-white">
                    <div className="w-10 h-10 rounded-full">
                    <img 
                        className="rounded" 
                        src={user.photoURL}
                        alt={user.displayName} 
                        referrerPolicy="no-referrer" 
                    />
                    </div>
                    <small>Hi, {user.displayName}!</small>
                </div>
                )}; 
              <Nav.Link href='/' className='mx-2'>Return to Book List</Nav.Link>
              <Nav.Link href='/create' className='mx-2'>Create</Nav.Link>
            {user && !loading && (
              <button onClick={logout} className="btn btn-danger btn-sm">
              Sign out
            </button>)}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </div>
    </Navbar>
  );
};

export default NavBar;
