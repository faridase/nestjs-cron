/* eslint-disable prettier/prettier */
import { ReturnDto } from './return.dto';

export const GlobalResponseError: (
  statusCode: number,
  message: any,
  data: any,
) => ReturnDto = (
  statusCode: number,
  message: any,
  data: any,
): ReturnDto => {
  return {
    statusCode: statusCode,
    message,
    data,
    success: false,
  };
};
