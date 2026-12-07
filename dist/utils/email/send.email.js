import { createTransport } from "nodemailer";
import Mail from "nodemailer/lib/mailer";
export const sendEmail = async (data) => {
    const transporter = createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL,
            pass: process.env.PASSWORD,
        },
    });
    const info = await transporter.sendMail({
        ...data,
        from: `"Social_Media TEAM" <${process.env.EMAIL}>`,
    });
    console.log("Message sent: %s", info.messageId);
};
//# sourceMappingURL=send.email.js.map