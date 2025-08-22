import { Module } from '@nestjs/common';
import { EmailsService } from './emails.service';
import { EmailsController } from './emails.controller';
import {UsersModule} from "../users/users.module";
import {SendGridSender} from "../senders/sendgrid.sender";
import {AuthModule} from "../auth/auth.module";

@Module({
    imports: [UsersModule,AuthModule],
    controllers: [EmailsController],
    providers: [
        EmailsService,
        SendGridSender,
        {
            provide: 'EmailSender',
            useExisting: SendGridSender,
        }
    ],
    exports: [EmailsService],
})
export class EmailsModule {}