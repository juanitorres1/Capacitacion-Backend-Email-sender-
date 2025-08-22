export interface EmailSenderInterface {
    sendEmail(data: {
        to: string;
        from: string;
        subject: string;
        text: string;
        html?: string;
    }): Promise<void>;
}