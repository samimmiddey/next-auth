import { navbarData } from '@/data/navigation/navigation.data';
import Link from 'next/link';
import { Button } from '../ui/button';
import { auth, signOut } from '@/auth';

const Navbar = async () => {
   const session = await auth();

   return (
      <div className='px-4 py-2.5 flex items-center gap-4 justify-between bg-indigo-600'>
         <Link href='/' className='text-2xl font-bold'>NextAuth</Link>
         <div className="flex items-center gap-8">
            {
               navbarData.map(item => (
                  <Link
                     key={item.path}
                     className=''
                     href={item.path}
                  >
                     {item.name}
                  </Link>
               ))
            }
            {
               session?.user ? (
                  <form
                     action={async () => {
                        "use server";
                        await signOut();
                     }}
                  >
                     <Button
                        size='lg'
                        variant='default'
                        className='text-zinc-200! bg-rose-600!'
                        type='submit'
                     >
                        Logout
                     </Button>
                  </form>
               ) : (
                  <div className='flex items-center gap-1.5'>
                     <Link href='/login'>
                        <Button
                           size='lg'
                           variant='ghost'
                           className='hover:bg-background/5 text-zinc-200!'
                        >
                           Login
                        </Button>
                     </Link>
                     <Link href='/register'>
                        <Button
                           size='lg'
                           variant='default'
                           className='text-zinc-200!'
                        >
                           Register
                        </Button>
                     </Link>
                  </div>
               )
            }
         </div>
      </div>
   );
};

export default Navbar;