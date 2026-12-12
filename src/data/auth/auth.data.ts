import { LoginTypes, RegisterTypes } from "./auth.types";

export const loginData: LoginTypes = {
   title: "Welcome back",
   desc: "Please enter your email and password to login",
   fields: [
      {
         name: 'email',
         type: 'email',
         placeholder: 'Enter your email address',
         label: 'Email Address'
      },
      {
         name: 'password',
         type: 'password',
         placeholder: 'Enter your password',
         label: 'Password'
      }
   ]
};

export const emptyLoginFields = {
   email: '',
   password: ''
};

export const registrationData: RegisterTypes = {
   title: "Create an Account",
   desc: "Please enter your details to create your account",
   fields: [
      {
         name: 'name',
         type: 'text',
         placeholder: 'Enter your full name',
         label: 'Full Name'
      },
      {
         name: 'email',
         type: 'email',
         placeholder: 'Enter your email address',
         label: 'Email Address'
      },
      {
         name: 'password',
         type: 'password',
         placeholder: 'Enter your password',
         label: 'Password'
      },
      {
         name: 'confirmPassword',
         type: 'password',
         placeholder: 'Re-enter your password',
         label: 'Confirm Password'
      }
   ]
};

export const emptyRegisterFields = {
   name: '',
   email: '',
   password: '',
   confirmPassword: ''
};