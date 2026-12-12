import { cn } from '@/lib/utils';
import PrimaryTitle from '../common/primary-title';
import PrimaryBody from '../common/primary-body';

interface FormLayoutProps {
   title: string;
   desc: string;
   className?: string;
   children: React.ReactElement;
}

const FormLayout = ({ title, desc, className, children }: FormLayoutProps) => {
   return (
      <div className={cn('mt-10 flex flex-col gap-3 mx-auto w-full max-w-112.5 p-6 bg-zinc-800 rounded-xl', className)}>
         <PrimaryTitle text={title} />
         <PrimaryBody text={desc} />
         {children}
      </div>
   );
};

export default FormLayout;