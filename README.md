# Tenant Pre-Screening Form – Deva Rentals

This is a standalone HTML/CSS/JS form that matches the **Guest Card: Tenant Pre-Screening Call Sheet** design. When someone fills the form and clicks **Submit**, all data is sent to your email (e.g. Gmail) using [EmailJS](https://www.emailjs.com/).

## Quick start

1. Open `index.html` in a browser (double-click or use Live Server).
2. To receive submissions by email, complete the **Gmail / EmailJS setup** below and add your credentials in `script.js`.

---

## Gmail / EmailJS setup (receive form data on your email)

EmailJS sends emails from the browser to your inbox. You use your **Gmail** (or any email) as the **recipient** in the template.

### 1. Create an EmailJS account

- Go to [https://www.emailjs.com/](https://www.emailjs.com/)
- Sign up (free tier is enough).

### 2. Add Gmail as the receiving email

- In the dashboard, go to **Email Services** → **Add New Service**.
- Choose **Gmail** (or “Other” and use your Gmail SMTP if you prefer).
- Connect your Gmail so EmailJS can **send** emails.  
  The **recipient** (where form data goes) is set in the **template** in the next step.

### 3. Create an email template

- Go to **Email Templates** → **Create New Template**.
- **To Email:** enter **your Gmail** (e.g. `yourname@gmail.com`) – this is where form submissions will be sent.
- **Subject:** e.g. `Tenant Pre-Screening – {{property_address}}`
- **Content (Body):** use the variable that contains the full form text:

  ```
  New submission from {{from_name}}

  {{message}}
  ```

  Optional: you can use `{{reply_to}}` in your template if you want a “Reply-To” header.

- **If line breaks don't show in your email:** use an **HTML** template in EmailJS and in the body use `{{{ message_html }}}` (triple braces so HTML isn't escaped). The app sends both `message` (plain) and `message_html` (with `<br>` for line breaks).

- Save the template and copy the **Template ID** (e.g. `template_xxxx`).

### 4. Get your Service ID and Public Key

- **Service ID:** Email Services → your Gmail service → copy **Service ID** (e.g. `service_xxxx`).
- **Public Key:** Account → **API Keys** → copy your **Public Key**.

### 5. Put the keys in `script.js`

Open `script.js` and replace the placeholders at the top:

```javascript
const EMAIL_CONFIG = {
  serviceID: 'YOUR_SERVICE_ID',   // e.g. 'service_abc123'
  templateID: 'YOUR_TEMPLATE_ID', // e.g. 'template_xyz789'
  publicKey: 'YOUR_PUBLIC_KEY'    // e.g. 'abcdefghijk'
};
```

Save the file. When users submit the form, you’ll receive an email at the Gmail address you set in the template, with all form data in the body.

---

## Files

- **index.html** – Form layout (property info, household, applicants table, additional info, notes).
- **styles.css** – Styling to match the original design (borders, header, tables).
- **script.js** – Collects form data, builds the email body, and sends it via EmailJS. Contains `EMAIL_CONFIG` for your Service ID, Template ID, and Public Key.

---

## Optional: run locally with a simple server

If you run into CORS or script loading issues, serve the folder with a local server, e.g.:

- **VS Code:** install “Live Server” and “Open with Live Server” on `index.html`.
- **Node:** `npx serve .` in the project folder, then open the URL shown.
- **Python:** `python -m http.server 8000` then open `http://localhost:8000`.

After setup, open the form, fill it, and click **Submit Form** – the data will be sent to your Gmail (or whatever email you set in the EmailJS template).
