import { cn } from "@/lib/utils";

interface PageLayoutProps {
   className?: string;
   children: React.ReactElement;
}

const PageLayout = ({ className, children }: PageLayoutProps) => {
   return (
      <div className={cn('flex flex-col gap-3 container mt-10! items-center text-center', className)}>
         {children}
      </div>
   );
};

export default PageLayout;