import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';

@Injectable()
export class RoleGuard implements CanActivate {

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    
    // Asumimos que AuthGuard ya almacenó el payload en request.user
    const user = request.user;
    const userId = request.body['userId'];

    if (userId && userId !== user?.id) {
      throw new ForbiddenException("Accion no permitida");
    }

    return true;
  }
}