import emailjs from '@emailjs/browser';
import { EMAILJS_CONFIG } from './emailjs-config';

// Initialize EmailJS with your public key
emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);

export interface ContactFormData {
    name: string;
    business: string;
    budget: string;
    timeline: string;
    message: string;
}

export const sendContactEmail = async (formData: ContactFormData): Promise<{ success: boolean; error?: string }> => {
    try {
        const templateParams = {
            from_name: formData.name,
            business: formData.business,
            budget: formData.budget,
            timeline: formData.timeline,
            message: formData.message,
            reply_to: 'customer@email.com', // You can add an email field to the form if needed
            to_email: EMAILJS_CONFIG.TO_EMAIL,
        };

        const response = await emailjs.send(
            EMAILJS_CONFIG.SERVICE_ID,
            EMAILJS_CONFIG.TEMPLATE_ID,
            templateParams
        );

        console.log('Email sent successfully:', response);
        return { success: true };
    } catch (error) {
        console.error('Failed to send email:', error);
        return {
            success: false,
            error: error instanceof Error ? error.message : 'Failed to send email'
        };
    }
};
