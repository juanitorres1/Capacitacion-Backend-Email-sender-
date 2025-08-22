import { Injectable, Inject } from "@nestjs/common";
import { User } from "@prisma/client";
import { UsersRepository } from "../users/users.repository";
import { EmailSenderInterface } from "../interfaces/email-sender.interface";

@Injectable()
export class EmailsService {
    constructor(
        private repository: UsersRepository,
        @Inject('EmailSender') private emailSender: EmailSenderInterface
    ) {
    }

    async sendEmail(
        to: string,
        subject: string,
        text: string,
        html?: string,
        user?: User,
        isNewDay: boolean = false
    ): Promise<{ success: boolean; message: string; emailsSentToday: number }> {
        try {
            await this.emailSender.sendEmail({
                to,
                from: process.env.SENDGRID_FROM_EMAIL,
                subject,
                text,
                html,
            });

            let newEmailCount: number;

            if (isNewDay) {
                await this.repository.resetEmailCount(user.id);
                newEmailCount = 1;
            } else {
                await this.repository.incrementEmailCount(user.id);
                newEmailCount = user.emailsSent + 1;
            }

            return {
                success: true,
                message: "Email sent successfully",
                emailsSentToday: newEmailCount
            };
        } catch (error) {
            throw new Error("Failed to send email");
        }
    }
}