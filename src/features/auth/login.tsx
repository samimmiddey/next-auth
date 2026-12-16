"use client";

import FormLayout from '@/components/layouts/form-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { emptyLoginFields, loginData } from '@/data/auth/auth.data';
import { useForm } from 'react-hook-form';
import { loginSchema, LoginSchemaTypes } from './schemas/auth.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import InputError from '@/components/common/input-error';
import { useMutation } from '@/hooks/use-mutation';
import { login } from './services/auth.client.service';
import { toast } from 'sonner';
import { Spinner } from '@/components/ui/spinner';
import { useRouter, useSearchParams } from 'next/navigation';
import Social from './components/social';
import FeedbackCard from '@/components/common/feedback-card';
import { getSafeRedirectUrl } from '@/utils/check-redirect-url';

const Login = () => {
   const searchParams = useSearchParams();
   const oAuthError = searchParams.get('error') === 'OAuthAccountNotLinked' ? 'Email already in use with a different provider' : '';
   const redirectUrl = getSafeRedirectUrl(searchParams.get('redirect_url'));

   const {
      register,
      handleSubmit,
      reset,
      formState: { errors }
   } = useForm<LoginSchemaTypes>({
      defaultValues: emptyLoginFields,
      resolver: zodResolver(loginSchema)
   });

   const router = useRouter();

   // Login mutation
   const { isPending, error, mutate } = useMutation(login);

   const handleLogin = async (data: LoginSchemaTypes) => {
      const res = await mutate(data);

      if (res?.success) {
         toast.success('Successfully logged in');
         reset();
         router.push(redirectUrl);
         router.refresh();
      }
   };

   return (
      <FormLayout
         title={loginData.title}
         desc={loginData.desc}
      >
         <>
            <form
               onSubmit={handleSubmit(handleLogin)}
               className='flex flex-col gap-4 mt-2'
            >
               {
                  loginData.fields.map(item => {
                     const { label, name, ...rest } = item;
                     return (
                        <div
                           key={name}
                           className="flex flex-col gap-2.5"
                        >
                           <Label>{label}</Label>
                           <Input
                              {...rest}
                              {...register(name)}
                              className='rounded-sm h-10 border-zinc-600 text-sm'
                           />
                           {
                              errors[name] &&
                              <InputError text={errors[name].message ?? ''} />
                           }
                        </div>
                     );
                  })
               }
               {
                  (error || oAuthError) &&
                  <FeedbackCard
                     type='error'
                     text={error || oAuthError}
                  />
               }
               <Button
                  className='h-10 rounded-sm bg-indigo-600! mt-1'
                  type='submit'
                  disabled={isPending}
               >
                  {isPending ? <><Spinner /> Submitting...</> : 'Submit'}
               </Button>
            </form>
            <Social />
         </>
      </FormLayout>
   );
};

export default Login;