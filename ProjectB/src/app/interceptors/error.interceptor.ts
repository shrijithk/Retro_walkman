import { HttpInterceptorFn } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
    return next(req).pipe(
        catchError((error) => {
            console.error('>> CRITICAL ERROR DETECTED:', error);
            // We could inject SnackBar here if it was a class-based interceptor,
            // but simpler to just log for now or rethrow.
            return throwError(() => error);
        })
    );
};
