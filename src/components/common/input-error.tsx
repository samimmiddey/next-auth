const InputError = ({ text }: { text: string; }) => {
   return (
      <p className='text-[13px] text-red-400'>{text}</p>
   );
};

export default InputError;