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

const Register = () => {
   const {
      register,
      handleSubmit,
      formState: { errors }
   } = useForm<RegisterSchemaTypes>({
      defaultValues: emptyRegisterFields,
      resolver: zodResolver(registerSchema)
   });

   const handleRegistration = (data: RegisterSchemaTypes) => {
      console.log(data);
   };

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
            >
               Submit
            </Button>
         </form>
      </FormLayout>
   );
};

export default Register;