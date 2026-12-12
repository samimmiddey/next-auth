interface Success<T> {
   success: true;
   data: T;
}

interface Failure {
   success: false;
   error: string;
}

export type BaseResponse<T> = Success<T> | Failure;