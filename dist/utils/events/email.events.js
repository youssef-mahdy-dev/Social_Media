import { EventEmitter } from "node:events";
import { template } from "../email/verify.email.template.js";
import { sendEmail } from "../email/send.email.js";
export const emailEvent = new EventEmitter();
emailEvent.on("confirmEmail", async (data) => {
    try {
        data.subject = emailSubject.confirmEmailSubject;
        data.html = template({
            code: Number(data.verificationCode),
            firstName: data.username,
            subject: data.subject,
        });
        await sendEmail(data);
    }
    catch (error) {
        console.log("Fail to send Email", error);
    }
});
emailEvent.on("resetPassword", async (data) => {
    try {
        data.html = template({
            code: Number(data.verificationCode),
            firstName: data.username,
            subject: emailSubject.resetPasswordSubject,
        });
        await sendEmail(data);
    }
    catch {
        console.error("Could not send password reset email");
    }
});
export var emailSubject;
(function (emailSubject) {
    emailSubject["confirmEmailSubject"] = "Please Confirm Your Email";
    emailSubject["resetPasswordSubject"] = "Reset Your Password";
})(emailSubject || (emailSubject = {}));
//# sourceMappingURL=email.events.js.map