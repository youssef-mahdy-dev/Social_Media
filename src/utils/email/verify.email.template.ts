
export const template = ({
    code,
    firstName,
    subject,
}: {
    code: number;
    firstName: string;
    subject: string;
}): string => {
    return `<!DOCTYPE html>
    <html>
        <head>
            <title>${subject}</title>
        </head>
        <body>
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #ddd; border-radius: 8px; overflow: hidden;">
                <div style="background-color: #007BFF; color: #fff; padding: 20px; text-align: center;">
                    <h2>${subject}</h2>
                </div>
                <div style="padding: 20px;">
                    <h3>Hello ${firstName},</h3>
                    <p>Thank you for signing up with Route Academy. To complete your registration and start using your account, please get code to activate your account:</p>
                    <div style="text-align: center; margin: 20px 0;">
                        <span style="background-color: #007BFF; color: #fff; padding: 10px 20px; font-size: 20px; font-weight: bold; border-radius: 5px;">${code}</span>
                    </div>
                    <p>If you did not sign up for this account, please ignore this email.</p>
                </div>
            </div>
        </body>
    </html>`;
};
