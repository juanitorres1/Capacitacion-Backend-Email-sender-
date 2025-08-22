import {Controller, Post, Body, ForbiddenException, UseGuards, Request} from '@nestjs/common';
import { EmailsService } from './emails.service';
import { JwtAuthGuard } from '../guards/auth.guard';

@Controller('emails')
export class EmailsController {
    constructor(private readonly emailsService: EmailsService) {}

    @Post('send')
    @UseGuards(JwtAuthGuard)
    async sendMail(
        @Body() body: { to: string, subject: string, text: string, html?: string },
        @Request() req
    ) {
        const user = req.user;
        const today = new Date();
        const lastEmailDate = new Date(user.lastResetDate);

        const isNewDay = today.toDateString() !== lastEmailDate.toDateString();

        if (!isNewDay && user.emailsSent >= 1000) {
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);
            tomorrow.setHours(0, 0, 0, 0);

            throw new ForbiddenException({
                message: 'Daily email limit of 1000 emails exceeded',
                error: 'Forbidden',
                statusCode: 403,
                quotaResetTime: tomorrow.toISOString(),
                emailsSentToday: user.emailsSent
            });
        }

        return this.emailsService.sendEmail(body.to, body.subject, body.text, body.html, user, isNewDay);
    }
}