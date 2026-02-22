import React, { ReactNode } from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {

  return (
    <div className="flex flex-col w-full min-h-screen">
      <Navbar/>
      <div className="flex flex-1 w-full">
        <main className="w-full flex-1 px-6 lg:px-16 mt-[142px]">{children}</main>
      </div>
      <Footer/>
    </div>
  );
};

export default Layout;
