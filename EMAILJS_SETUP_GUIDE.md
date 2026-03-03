# 📧 EmailJS Setup Guide - Complete in 5 Minutes!

## Your Email: workmohammedmustafa2k4@gmail.com

Follow these steps to complete the EmailJS integration:

---

## Step 1: Create EmailJS Account

1. Go to **https://www.emailjs.com/**
2. Click **"Sign Up"**
3. Sign up using your Gmail: **workmohammedmustafa2k4@gmail.com**
4. Verify your email

---

## Step 2: Add Email Service (Gmail)

1. After logging in, go to **"Email Services"** in the left sidebar
2. Click **"Add New Service"**
3. Select **"Gmail"**
4. Click **"Connect Account"**
5. Sign in with your Gmail: **workmohammedmustafa2k4@gmail.com**
6. Allow EmailJS to access your Gmail
7. Give it a name (e.g., "My Gmail Service")
8. Click **"Create Service"**
9. **Copy the Service ID** (looks like: `service_xxxxxxx`)

---

## Step 3: Create Email Template

1. Go to **"Email Templates"** in the left sidebar
2. Click **"Create New Template"**
3. Use this template:

### Template Settings:
- **Template Name**: Contact Form Submission

### Email Subject:
```
New Contact Form: {{from_name}}
```

### Email Body (Content):
```
Hello Mustafa,

You have received a new contact form submission from your website!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📋 CONTACT DETAILS:

Name: {{from_name}}
Business Type: {{business}}
Budget: {{budget}}
Timeline: {{timeline}}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💬 MESSAGE:

{{message}}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This message was sent from your website contact form.

Best regards,
Your Website
```

### Template Variables to Add:
Make sure these variables are in your template:
- `{{from_name}}`
- `{{business}}`
- `{{budget}}`
- `{{timeline}}`
- `{{message}}`
- `{{to_email}}`

4. In the **"To Email"** field, enter: `{{to_email}}`
5. Click **"Save"**
6. **Copy the Template ID** (looks like: `template_xxxxxxx`)

---

## Step 4: Get Your Public Key

1. Click on your **profile/account name** in the top right
2. Go to **"Account"** → **"General"** or **"API Keys"**
3. Find your **Public Key** (looks like: `xxxxxxxxxxxxxx`)
4. **Copy the Public Key**

---

## Step 5: Update Your Code

Open the file: `src/lib/emailjs-config.ts`

Replace the placeholder values with your actual credentials:

```typescript
export const EMAILJS_CONFIG = {
  PUBLIC_KEY: 'YOUR_PUBLIC_KEY_HERE',     // ← Paste your Public Key here
  SERVICE_ID: 'YOUR_SERVICE_ID_HERE',     // ← Paste your Service ID here
  TEMPLATE_ID: 'YOUR_TEMPLATE_ID_HERE',   // ← Paste your Template ID here
  TO_EMAIL: 'workmohammedmustafa2k4@gmail.com',
};
```

### Example (with fake credentials):
```typescript
export const EMAILJS_CONFIG = {
  PUBLIC_KEY: 'AbCdEfGhIjKlMnOp',
  SERVICE_ID: 'service_abc1234',
  TEMPLATE_ID: 'template_xyz5678',
  TO_EMAIL: 'workmohammedmustafa2k4@gmail.com',
};
```

---

## Step 6: Test It!

1. Save the `emailjs-config.ts` file
2. Go to your website (http://localhost:8080)
3. Scroll to the contact form
4. Fill out the form with test data
5. Click **"Send Message"**
6. Check your Gmail inbox: **workmohammedmustafa2k4@gmail.com**
7. You should receive an email within seconds!

---

## ✅ What Happens When Someone Submits the Form?

1. **Email sent to you** at workmohammedmustafa2k4@gmail.com
2. **Success message** shown to the user
3. **WhatsApp opens** as a backup (after 1 second)
4. **Form clears** automatically

If email fails:
- User sees error message
- WhatsApp opens immediately as fallback
- You still get the message via WhatsApp

---

## 🎯 Free Tier Limits

EmailJS Free Plan:
- ✅ **200 emails per month**
- ✅ Unlimited templates
- ✅ No credit card required
- ✅ Perfect for starting out

If you need more:
- **Personal Plan**: $7/month - 1,000 emails
- **Professional Plan**: $15/month - 10,000 emails

---

## 🔧 Troubleshooting

### Email not sending?
1. Check browser console for errors (F12)
2. Verify all credentials are correct in `emailjs-config.ts`
3. Make sure you connected Gmail in EmailJS dashboard
4. Check EmailJS dashboard for error logs

### Not receiving emails?
1. Check your **Spam/Junk** folder
2. Verify `to_email` is set correctly in template
3. Check EmailJS dashboard → "Email Services" → Make sure Gmail is connected

### Template variables not working?
1. Make sure variable names match exactly: `{{from_name}}`, `{{business}}`, etc.
2. Variables are case-sensitive
3. Use double curly braces: `{{variable}}` not `{variable}`

---

## 📱 Additional Features You Can Add Later

### 1. Auto-Reply to Customer
Create a second template that sends a confirmation email to the customer

### 2. Add Email Field to Form
Collect customer email and send them a confirmation

### 3. Track Submissions
Use Google Analytics to track form submissions

### 4. Spam Protection
Add Google reCAPTCHA to prevent spam

---

## 🎉 You're All Set!

Once you complete these steps, your contact form will:
- ✅ Send emails to your Gmail
- ✅ Show success/error messages
- ✅ Have loading states
- ✅ Clear form after submission
- ✅ Open WhatsApp as backup
- ✅ Look professional and work reliably

---

## 📞 Need Help?

If you get stuck:
1. Check the EmailJS documentation: https://www.emailjs.com/docs/
2. Watch their video tutorials
3. Check the browser console for error messages

Good luck! 🚀
