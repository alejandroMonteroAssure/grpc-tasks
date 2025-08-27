import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from "@nestjs/common";
import { Response } from "express";
import { status as GrpcStatus } from "@grpc/grpc-js";

@Catch()
export class GrpcToHttpExceptionFilter implements ExceptionFilter {
    catch(exception: any, host: ArgumentsHost){
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();

        if(exception.code && exception.details){
            const status = this.grpcToHttpStatus(exception.code);
            response.status(status).json({
                statusCode: status,
                message: exception.details,
            });
        } else{
            if(exception instanceof HttpException){
                response.status(exception.getStatus()).json(exception.getResponse());
            } else {
                response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
                    statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
                    message: 'Internal server error',
                });
            }
        }
    }

    private grpcToHttpStatus(grpcStatus: GrpcStatus): HttpStatus {
        switch (grpcStatus) {
            case GrpcStatus.NOT_FOUND:
                return HttpStatus.NOT_FOUND;
            case GrpcStatus.ALREADY_EXISTS:
                return HttpStatus.CONFLICT;
            case GrpcStatus.FAILED_PRECONDITION:
                return HttpStatus.CONFLICT;
            default:
                return HttpStatus.INTERNAL_SERVER_ERROR;
        }
    }
}