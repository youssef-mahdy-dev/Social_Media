import { EventEmitter } from "node:events";
import type { Mail, SendMailOptions } from "nodemailer";
import { template } from "../email/verify.email.template.js";
import { sendEmail } from "../email/send.email.js";

export const emailEvent = new EventEmitter();

type IEmail = Omit<Mail.Options, "otp"> & {
  verificationCode: string;
  username: string;
};

emailEvent.on("confirmEmail", async (data: IEmail) => {
  try {
    data.subject = emailSubject.confirmEmailSubject;

    data.html = template({
      code: Number(data.verificationCode),
      firstName: data.username,
      subject: data.subject,
    });

    await sendEmail(data);
  } catch (error) {
    console.log("Fail to send Email", error);
  }
});

emailEvent.on("resetPassword", async (data: IEmail) => {
  try {
   
    data.html = template({
      code: Number(data.verificationCode),
      firstName: data.username,
      subject: emailSubject.resetPasswordSubject,
    });
    await sendEmail(data);
  } catch {
    console.error("Could not send password reset email");
  }
});

export enum emailSubject {
  confirmEmailSubject = "Please Confirm Your Email",

  resetPasswordSubject = "Reset Your Password",
}
