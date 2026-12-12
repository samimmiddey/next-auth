import PrimaryBody from '@/components/common/primary-body';
import PrimaryTitle from '@/components/common/primary-title';
import PageLayout from '@/components/layouts/page-layout';

const Home = () => {
   return (
      <PageLayout>
         <>
            <PrimaryTitle text='Home Page' />
            <PrimaryBody text='This is the home page. This is a public route' />
         </>
      </PageLayout>
   );
};

export default Home;