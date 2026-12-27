import {MailtrapClient} from "mailtrap";

const TOKEN = "727c5d57af96d0052f6423a73ebd1288";

export const client = new MailtrapClient({
  token: TOKEN,
});

export const sender = {
  email: "hello@demomailtrap.co",
  name: "Mathew",
};
const recipients = [
  {
    email: "javadala.mathew@gmail.com",
  }
];

