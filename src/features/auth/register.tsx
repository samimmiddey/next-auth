"use client";

import FormLayout from '@/components/layouts/form-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { emptyRegisterFields, registrationData } from '@/data/auth/auth.data';
import { useForm } from 'react-hook-form';
import { registerSchema, RegisterSchemaTypes } from './schemas/auth.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import InputError from '@/components/common/input-error';
import { useMutation } from '@/hooks/use-mutation';
import { createUser } from './services/auth.client.service';
import { useState } from 'react';
import { Spinner } from '@/components/ui/spinner';
import { useSearchParams } from 'next/navigation';
import Social from './components/social';
import FeedbackCard from '@/components/common/feedback-card';

const Register = () => {
   const [success, setSuccess] = useState<boolean>(false);
   const searchParams = useSearchParams();
   const oAuthError = searchParams.get('error') === 'OAuthAccountNotLinked' ? 'Email already in use with a different provider' : '';

   const {
      register,
      handleSubmit,
      reset,
      formState: { errors }
   } = useForm<RegisterSchemaTypes>({
      defaultValues: emptyRegisterFields,
      resolver: zodResolver(registerSchema)
   });

   // Registration mutation
   const { isPending, error, mutate } = useMutation(createUser);

   const handleRegistration = async (data: RegisterSchemaTypes) => {
      setSuccess(false);
      const res = await mutate(data);

      if (res?.success) {
         setSuccess(res.success);
         reset();
      }
   };

   return (
      <FormLayout
         title={registrationData.title}
         desc={registrationData.desc}
      >
         <>
            <form
               onSubmit={handleSubmit(handleRegistration)}
               className='flex flex-col gap-4 mt-2'
            >
               {
                  registrationData.fields.map(item => {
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
               {
                  success &&
                  <FeedbackCard
                     type='success'
                     text='Account created successfully!'
                  />
               }
               <Button
                  className='h-10 rounded-sm bg-indigo-600! mt-1'
                  type='submit'
                  disabled={isPending}
               >
                  {isPending ? <><Spinner /> Submitting..</> : 'Submit'}
               </Button>
            </form>
            <Social />
         </>
      </FormLayout>
   );
};

export default Register;