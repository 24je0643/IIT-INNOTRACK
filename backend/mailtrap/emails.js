import { VERIFICATION_EMAIL_TEMPLATE,PASSWORD_RESET_REQUEST_TEMPLATE,PASSWORD_RESET_SUCCESS_TEMPLATE,WELCOME_EMAIL_TEMPLATE} from "./emailTemplates.js"
import { client,sender } from "./mailtrap.config.js"
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
dotenv.config();

export const sendVerificationEmail = async(email, token) => {
    const recipients = [
        {
            email: email,
        }]
   try {
    let transporter = nodemailer.createTransport({
        service:'gmail',
        auth:{
            user:process.env.NODEMAILER_UN,
            pass:process.env.NODEMAILER_PASSWORD
        }
    })
    var message = {
        from:process.env.NODEMAILER_UN,
        to:email,
        subject:"Verify your email",
        html:VERIFICATION_EMAIL_TEMPLATE.replace("{verificationCode}",token),
        }
    // const response = await client.send({
    //     from: sender,
    //     to: recipients,
    //     subject: "Verify your email",
    //     html:VERIFICATION_EMAIL_TEMPLATE.replace("{verificationCode}",token),
    //     category: "Verification Email",

    // });
    let response = await transporter.sendMail(message)
    console.log("Email sent successfully",response);
   } catch (error) {
    console.error("Error sending email",error);
    throw new Error("Error sending email");
   }
}

export const sendWelcomeEmail = async(email, name) => {
    const recipients = [
        {
            email: email,
        }]
   try {
    // const response = await client.send({
    //     from: sender,
    //     to: recipients,
    //     template_uuid: "d12065a9-33e4-48a8-a9e5-1daee95ba060",
    //     template_variables:
    //         {
    //             "name":name,

    //         },

        

    // });
    let transporter = nodemailer.createTransport({
        service:'gmail',
        auth:{
            user:process.env.NODEMAILER_UN,
            pass:process.env.NODEMAILER_PASSWORD
        }
    })
    var message = {
        from:process.env.NODEMAILER_UN,
        to:email,
        subject:"Successful login",
        html:WELCOME_EMAIL_TEMPLATE.replace("{User's Name}",name),
        }
 
    let response = await transporter.sendMail(message)
    console.log("Email sent successfully",response);
   } catch (error) {
    console.error("Error sending email",error);
    throw new Error("Error sending email");
   }
}

export const sendResetPasswordEmail = async(email, resetURL) => {
    const recipients = [
        {
            email: email,
        }]
   try {
    // const response = await client.send({
    //     from: sender,
    //     to: recipients,
    //     subject: "Reset your password",
    //     html:PASSWORD_RESET_REQUEST_TEMPLATE.replace("{resetURL}",resetURL),
    //     category: "Reset Password",

    // });
    let transporter = nodemailer.createTransport({
        service:'gmail',
        auth:{
            user:process.env.NODEMAILER_UN,
            pass:process.env.NODEMAILER_PASSWORD
        }
    })
    var message = {
        from:process.env.NODEMAILER_UN,
        to:email,
        subject:"Reset your password",
        html:PASSWORD_RESET_REQUEST_TEMPLATE.replace("{resetURL}",resetURL),
        }
    // const response = await client.send({
    //     from: sender,
    //     to: recipients,
    //     subject: "Verify your email",
    //     html:VERIFICATION_EMAIL_TEMPLATE.replace("{verificationCode}",token),
    //     category: "Verification Email",

    // });
    let response = await transporter.sendMail(message)
    console.log("Email sent successfully",response);
   } catch (error) {
    console.error("Error sending email",error);
    throw new Error("Error sending email");
   }
}

export const sendResetSuccessEmail = async(email) => {
    const recipients = [
        {
            email: email,
        }]
   try {
    // const response = await client.send({
    //     from: sender,
    //     to: recipients,
    //     subject: "Password reset successful",
    //     html:PASSWORD_RESET_SUCCESS_TEMPLATE,
    //     category: "Reset Password",

    // });
    let transporter = nodemailer.createTransport({
        service:'gmail',
        auth:{
            user:process.env.NODEMAILER_UN,
            pass:process.env.NODEMAILER_PASSWORD
        }
    })
    var message = {
        from:process.env.NODEMAILER_UN,
        to:email,
        subject:"Reset successful",
        html:PASSWORD_RESET_SUCCESS_TEMPLATE,
        }
    // const response = await client.send({
    //     from: sender,
    //     to: recipients,
    //     subject: "Verify your email",
    //     html:VERIFICATION_EMAIL_TEMPLATE.replace("{verificationCode}",token),
    //     category: "Verification Email",

    // });
    let response = await transporter.sendMail(message)
    

    console.log("Email sent successfully",response);
   } catch (error) {
    console.error("Error sending email",error);
    throw new Error("Error sending email");
   }
}