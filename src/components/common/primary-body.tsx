import { cn } from '@/lib/utils';

interface PrimaryBodyProps {
   text: string;
   className?: string;
}

const PrimaryBody = ({ text, className }: PrimaryBodyProps) => {
   return (
      <h2 className={cn('text-sm', className)}>{text}</h2>
   );
};

export default PrimaryBody;