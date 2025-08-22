import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module';
import { JwtAuthGuard } from '../guards/auth.guard';
import { AdminGuard } from '../guards/admin.guard';

@Module({
    imports: [UsersModule],
    controllers: [AuthController],
    providers: [AuthService, JwtAuthGuard, AdminGuard],
    exports: [AuthService, JwtAuthGuard, AdminGuard],
})
export class AuthModule {}