# Email Setup Instructions

Your contact form is now configured with nodemailer! Here's how to set it up:

## Step 1: Configure Environment Variables

1. Open the `.env.local` file in your project root
2. Replace the placeholder values with your actual email credentials:

```bash
EMAIL_USER=your_actual_email@gmail.com
EMAIL_PASS=your_app_specific_password
```

## Step 2: Set Up Gmail App-Specific Password (Recommended)

For Gmail users, you'll need to create an app-specific password:

1. Go to your [Google Account settings](https://myaccount.google.com/)
2. Navigate to Security → 2-Step Verification (must be enabled)
3. Scroll down to "App passwords"
4. Generate a new app password for "Mail"
5. Use this 16-character password in your `EMAIL_PASS` variable

## Step 3: Alternative Email Services

### For Outlook/Hotmail:
```bash
EMAIL_USER=your_email@outlook.com
EMAIL_PASS=your_password
```

### For Custom SMTP:
Update the `route.ts` file to use custom SMTP settings:
```typescript
const transporter = nodemailer.createTransporter({
  host: 'smtp.your-provider.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
})
```

## Step 4: Test the Setup

1. Start your development server: `npm run dev`
2. Navigate to your contact page
3. Fill out and submit the form
4. Check for success/error toast messages

## Security Notes

- Never commit your `.env.local` file to version control
- The `.env.local` file is already in `.gitignore` by default in Next.js
- Use app-specific passwords instead of your main account password
- Consider using services like SendGrid or EmailJS for production

## Troubleshooting

- **"Authentication failed"**: Check your email/password credentials
- **"Connection refused"**: Verify your internet connection and email service settings  
- **"Invalid email"**: The validation happens both client-side and server-side
- **Rate limiting**: Gmail has sending limits; consider using a dedicated email service for high volume

## Production Considerations

For production deployment, consider:
- Using a dedicated email service (SendGrid, Mailgun, AWS SES)
- Adding rate limiting to prevent spam
- Implementing CAPTCHA for additional security
- Setting up email templates for better formatting