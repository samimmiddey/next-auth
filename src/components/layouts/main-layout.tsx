import React from 'react';
import Navbar from '../navigation/navbar';

const MainLayout = ({ children }: { children: React.ReactNode; }) => {
   return (
      <div>
         <Navbar />
         <main className="container">
            {children}
         </main>
      </div>
   );
};

export default MainLayout;