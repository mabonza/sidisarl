/**
 * Notification service — placeholder for email notifications.
 *
 * To implement, choose ONE of the options below:
 *
 * Option A — Firebase Cloud Functions:
 *   1. `firebase init functions` in project root.
 *   2. In functions/index.js, create an onDocumentCreated trigger on `applications/{appId}`.
 *   3. Use Nodemailer + Gmail or SendGrid inside the trigger.
 *   4. The function fires automatically; no changes needed here.
 *
 * Option B — EmailJS (client-side, no server):
 *   1. `npm install @emailjs/browser`
 *   2. Create an EmailJS account and a template with variables:
 *      {{applicant_name}}, {{job_title}}, {{email}}, {{phone}}.
 *   3. Replace the stub below:
 *      import emailjs from '@emailjs/browser'
 *      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
 */
export async function sendApplicationNotification(applicationData) {
  // TODO: implement via Firebase Cloud Functions or EmailJS (see comments above)
  console.info('[Notification] New application received:', {
    applicant: applicationData.fullName,
    job: applicationData.jobTitle,
    email: applicationData.email,
  })
}
