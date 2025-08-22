import { Injectable } from '@nestjs/common';
import { EmailSenderInterface } from '../interfaces/email-sender.interface';
import * as sgMail from '@sendgrid/mail';

@Injectable()
export class SendGridSender implements EmailSenderInterface {
    constructor() {
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);
    }

    async sendEmail(data: {
        to: string;
        from: string;
        subject: string;
        text: string;
        html?: string;
    }): Promise<void> {
        try {
            await sgMail.send(data);
        } catch (error) {
            console.error('SendGrid error:', error);
            throw new Error('Failed to send email via SendGrid');
        }
    }
}