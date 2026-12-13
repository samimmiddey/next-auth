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
import { toast } from 'sonner';
import { useEffect } from 'react';
import { Spinner } from '@/components/ui/spinner';
import { useRouter } from 'next/navigation';

const Register = () => {
   const {
      register,
      handleSubmit,
      reset,
      formState: { errors }
   } = useForm<RegisterSchemaTypes>({
      defaultValues: emptyRegisterFields,
      resolver: zodResolver(registerSchema)
   });

   const router = useRouter();

   // Registration mutation
   const { isPending, error, mutate } = useMutation(createUser);

   const handleRegistration = async (data: RegisterSchemaTypes) => {
      const res = await mutate(data);

      if (res?.success) {
         toast.success(res.message);
         reset();
         router.push('/login');
         router.refresh();
      }
   };

   // Error
   useEffect(() => {
      if (error) {
         toast.error(error);
      }
   }, [error]);

   return (
      <FormLayout
         title={registrationData.title}
         desc={registrationData.desc}
      >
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
            <Button
               className='h-10 rounded-sm bg-indigo-600! mt-1'
               type='submit'
               disabled={isPending}
            >
               {isPending ? <><Spinner /> Submitting..</> : 'Submit'}
            </Button>
         </form>
      </FormLayout>
   );
};

export default Register;