import { Toaster } from 'sonner';
import Navbar from '../navigation/navbar';

const MainLayout = ({ children }: { children: React.ReactNode; }) => {
   return (
      <div>
         <Navbar />
         <main className="container">
            {children}
         </main>
         <Toaster position='top-center' richColors />
      </div>
   );
};

export default MainLayout;