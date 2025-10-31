import React from 'react';
import Header from '../commonComponents/Header';
import Footer from '../commonComponents/Footer';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Header*/}
      <div className='sticky-top'>
          <Header />
      </div>

      {/* Main content */}
      <main className="flex-grow-1">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Layout;
