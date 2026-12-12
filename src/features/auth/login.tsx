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

const Login = () => {
   const {
      register,
      handleSubmit,
      formState: { errors }
   } = useForm<LoginSchemaTypes>({
      defaultValues: emptyLoginFields,
      resolver: zodResolver(loginSchema)
   });

   const handleLogin = (data: LoginSchemaTypes) => {
      console.log(data);
   };

   return (
      <FormLayout
         title={loginData.title}
         desc={loginData.desc}
      >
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
            <Button
               className='h-10 rounded-sm bg-indigo-600! mt-1'
               type='submit'
            >
               Submit
            </Button>
         </form>
      </FormLayout>
   );
};

export default Login;