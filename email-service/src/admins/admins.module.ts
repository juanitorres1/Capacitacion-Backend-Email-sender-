import { Module } from '@nestjs/common';
import { AdminsService } from './admins.service';
import { AdminsController } from './admins.controller';
import {UsersModule} from "../users/users.module";
import {AuthModule} from "../auth/auth.module";
@Module({
    imports: [UsersModule, AuthModule],
    controllers: [AdminsController],
    providers: [AdminsService],
    exports: [AdminsService],
})
export class AdminsModule {}