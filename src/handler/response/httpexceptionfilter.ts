/* eslint-disable prettier/prettier */
import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Inject,
  LoggerService,
} from '@nestjs/common';
import { Response } from 'express';
import { CannotCreateEntityIdMapError, EntityNotFoundError, EntityPropertyNotFoundError, QueryFailedError } from 'typeorm';
import { GlobalResponseError } from './globalresponseerror';
// import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  // constructor(
  //   @Inject(WINSTON_MODULE_NEST_PROVIDER)
  //   private readonly logger: LoggerService,
  // ) {}
  catch(exp: any, host: ArgumentsHost) {
    console.log(exp);
    // this.logger.error(exp);
    const context = host.switchToHttp();
    const response = context.getResponse<Response>();

    const hasKey = Object.keys(exp).length > 0 && exp.hasOwnProperty('response') ? true : false;
    const isHttpInstance = exp instanceof HttpException ? true : false;

    let message = hasKey && Array.isArray(exp.response.message) ? exp.response.message : [];
    if(hasKey && !Array.isArray(exp.response.message)){
      message = exp.response;
    }
    let statusCode = isHttpInstance ? exp.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
    const detail = hasKey && exp.response.error != undefined ? exp.response.error : [];

      switch (exp.constructor) {
        case QueryFailedError:  // this is a TypeOrm error
            statusCode = HttpStatus.UNPROCESSABLE_ENTITY
            message = (exp as QueryFailedError).message;
            break;
        case EntityNotFoundError:  // this is another TypeOrm error
            statusCode = HttpStatus.UNPROCESSABLE_ENTITY
            message = (exp as EntityNotFoundError).message;
            break;
        case EntityPropertyNotFoundError:  // this is another TypeOrm error
            statusCode = HttpStatus.UNPROCESSABLE_ENTITY
            message = (exp as EntityPropertyNotFoundError).message;
            break;
        case CannotCreateEntityIdMapError: // and another
            statusCode = HttpStatus.UNPROCESSABLE_ENTITY
            message = (exp as CannotCreateEntityIdMapError).message;
            break;
    }
    response.status(statusCode).json(GlobalResponseError(statusCode, message, detail));
  }
}