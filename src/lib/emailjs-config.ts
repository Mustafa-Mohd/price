// EmailJS Configuration
// To complete the setup:
// 1. Go to https://www.emailjs.com/
// 2. Sign up with your Gmail: workmohammedmustafa2k4@gmail.com
// 3. Add Email Service (Gmail)
// 4. Create a new Email Template with these variables:
//    - {{from_name}}
//    - {{business}}
//    - {{budget}}
//    - {{timeline}}
//    - {{message}}
//    - {{reply_to}}
// 5. Get your credentials from EmailJS dashboard:
//    - Public Key (from Account > API Keys)
//    - Service ID (from Email Services)
//    - Template ID (from Email Templates)
// 6. Replace the placeholder values below with your actual credentials

export const EMAILJS_CONFIG = {
    PUBLIC_KEY: 'L7xHkdr5B8dTtxnIC', // Replace with your EmailJS Public Key
    SERVICE_ID: 'service_Mustafa', // Replace with your EmailJS Service ID
    TEMPLATE_ID: 'template_2lhfvr2', // Replace with your EmailJS Template ID
    TO_EMAIL: 'workmohammedmustafa2k4@gmail.com',
};

// Example Email Template for EmailJS:
// Subject: New Contact Form Submission from {{from_name}}
//
// Body:
// Hello,
//
// You have received a new contact form submission:
//
// Name: {{from_name}}
// Business: {{business}}
// Budget: {{budget}}
// Timeline: {{timeline}}
// Message: {{message}}
//
// Reply to: {{reply_to}}
//
// Best regards,
// Your Website Contact Form
