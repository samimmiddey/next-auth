interface ClientErrorProps {
   error: unknown;
   message: string;
}

export const clientError = async ({ error, message }: ClientErrorProps) => {
   if (error instanceof Error && error.name === 'Error') throw error;

   throw new Error(message);
};