import nodemailer from 'nodemailer';
const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export default async function handler(request, response) {
    if (request.method !== 'POST') {
        return response.status(405).json({
            ok: false,
            message: 'Method not allowed'
        });
    }

    const email = String(request.body?.email || '').trim();

    if (!emailPattern.test(email)) {
        return response.status(400).json({
            ok: false,
            message: 'Invalid email'
        });
    }

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.GMAIL_USER,
            pass: process.env.GMAIL_APP_PASSWORD,
        },
    });
    try {
        await transporter.sendMail({
            from: `Ping <${process.env.GMAIL_USER}>`,
            to: email,
            subject: 'You are on the list',
            text: 'Thanks for subscribing. We will email you as soon as Ping launches.'
        });
        response.status(200).json({ ok: true });
    } catch (err) {
        console.log(err)
        response.status(500).json({ok: false, message: 'Could not send email'});
    }
}
