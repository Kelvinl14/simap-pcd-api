import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => {
        // Se o service já retornou no formato padronizado, manter
        if (data?.success !== undefined) {
          return data;
        }

        return {
          success: true,
          message: data?.message || 'Operação realizada com sucesso.',
          data: data?.data !== undefined ? data.data : data,
          ...(data?.meta && { meta: data.meta }),
        };
      }),
    );
  }
}
