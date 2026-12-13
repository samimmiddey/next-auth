import Link from 'next/link';
import { ArrowLeft, TriangleAlert } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ErrorCardProps {
   title?: string;
   message?: string;
}

const ErrorCard = ({
   title = 'Something went wrong',
   message = 'Oops! We could not complete your request. Please try again.',
}: ErrorCardProps) => {
   return (
      <div className='mt-10 mx-auto w-full max-w-112.5 p-6 bg-zinc-800 border border-zinc-700 rounded-xl flex flex-col items-center text-center gap-4'>
         <div className='size-12 rounded-full bg-red-500/15 border border-red-500/30 flex items-center justify-center text-red-400'>
            <TriangleAlert className='size-6' aria-hidden='true' />
         </div>

         <div className='flex flex-col gap-1.5'>
            <h2 className='text-2xl font-semibold text-zinc-100'>{title}</h2>
            <p className='text-sm text-zinc-400'>{message}</p>
         </div>

         <Link
            href='/login'
            className={cn(
               buttonVariants({ variant: 'default' }),
               'mt-2 h-10 w-full rounded-sm bg-indigo-600! hover:bg-indigo-500! text-white gap-2'
            )}
         >
            <span>Back to login</span>
         </Link>
      </div>
   );
};

export default ErrorCard;