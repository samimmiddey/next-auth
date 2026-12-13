"use client";

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { CircleCheck, TriangleAlert, X } from 'lucide-react';

interface FeedbackCardProps {
   text: string;
   type: 'success' | 'error';
   className?: string;
}

const FeedbackCard = ({ text, type, className }: FeedbackCardProps) => {
   const messageKey = `${type}:${text}`;
   const [dismissedKey, setDismissedKey] = useState<string | null>(null);

   if (!text || dismissedKey === messageKey) return null;

   const isSuccess = type === 'success';
   const Icon = isSuccess ? CircleCheck : TriangleAlert;

   return (
      <div
         role={isSuccess ? 'status' : 'alert'}
         className={cn(
            'flex items-center gap-2.5 rounded-sm border px-3 py-2.5 text-sm',
            isSuccess
               ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-300'
               : 'border-red-500/30 bg-red-500/15 text-red-300',
            className
         )}
      >
         <Icon className='size-4 shrink-0' aria-hidden='true' />
         <span className='flex-1'>{text}</span>
         <button
            type='button'
            onClick={() => setDismissedKey(messageKey)}
            aria-label='Close feedback'
            className={cn(
               'shrink-0 cursor-pointer rounded-xs p-0.5 transition-colors',
               isSuccess
                  ? 'text-emerald-300/80 hover:bg-emerald-500/20 hover:text-emerald-200'
                  : 'text-red-300/80 hover:bg-red-500/20 hover:text-red-200'
            )}
         >
            <X className='size-4' aria-hidden='true' />
         </button>
      </div>
   );
};

export default FeedbackCard;