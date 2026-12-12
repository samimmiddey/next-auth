import { cn } from '@/lib/utils';

interface PrimaryTitleProps {
   text: string;
   className?: string;
}

const PrimaryTitle = ({ text, className }: PrimaryTitleProps) => {
   return (
      <h2 className={cn('text-3xl font-semibold', className)}>{text}</h2>
   );
};

export default PrimaryTitle;