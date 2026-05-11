export class ApiError extends Error {
  constructor(
    public statusCode: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export const successResponse = (data: any, message: string = "Success") => {
  return {
    success: true,
    message,
    data,
  };
};

export const errorResponse = (
  statusCode: number,
  message: string,
  error?: any,
) => {
  return {
    success: false,
    statusCode,
    message,
    error,
  };
};
