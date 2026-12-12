import PrimaryBody from '@/components/common/primary-body';
import PrimaryTitle from '@/components/common/primary-title';
import PageLayout from '@/components/layouts/page-layout';

const Profile = () => {
   return (
      <PageLayout>
         <>
            <PrimaryTitle text='Profile Page' />
            <PrimaryBody text='This is the profile page. This is a protected route' />
         </>
      </PageLayout>
   );
};

export default Profile;