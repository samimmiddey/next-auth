import ScreenLoader from '@/components/common/screen-loader';
import Login from '@/features/auth/login';
import { Suspense } from 'react';

const LoginPage = () => {
   return (
      <Suspense fallback={<ScreenLoader />}>
         <Login />
      </Suspense>
   );
};

export default LoginPage;