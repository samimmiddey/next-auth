import { Toaster } from 'sonner';
import Navbar from '../navigation/navbar';
import { Suspense } from 'react';

const MainLayout = ({ children }: { children: React.ReactNode; }) => {
   return (
      <div>
         <Suspense fallback={<div className='h-14 bg-indigo-600' />}>
            <Navbar />
         </Suspense>
         <main className="container">
            {children}
         </main>
         <Toaster position='top-center' richColors />
      </div>
   );
};

export default MainLayout;