export const clientError = async (error: unknown, message: string) => {
   if (error instanceof Error && error.name === 'Error') throw error;

   throw new Error(message);
};