import React from 'react';
import Header from './Header';
import Footer from './Footer';
import { Outlet, useNavigation } from 'react-router-dom';
import Loader from './Loader';

const Layout = () => {
  const navigation = useNavigation();
  
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {navigation.state === 'loading' ? (
          <div className="min-h-screen flex items-center justify-center">
            <Loader text="Loading page..." />
          </div>
        ) : (
          <Outlet />
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
