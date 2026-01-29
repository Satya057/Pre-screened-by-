/**
 * EmailJS – send form to your Gmail
 * 1. Sign up at https://www.emailjs.com/
 * 2. Add Gmail (or any email) and get: Service ID, Template ID
 * 3. Get your Public Key from Account > API Keys
 * 4. Put them below and create a template with variables: {{propertyAddress}}, {{message}}, etc.
 */
const EMAIL_CONFIG = {
  serviceID: 'service_56tfw93',      // e.g. 'service_xxxx'
  templateID: 'template_ift2xwc',    // e.g. 'template_xxxx'
  publicKey: 'AkxVSy7yf_GBNe7Bu'       // e.g. 'xxxxxxxx'
};

const form = document.getElementById('tenant-form');
const submitBtn = document.getElementById('submit-btn');
const clearBtn = document.getElementById('clear-btn');
const toast = document.getElementById('toast');

function getFormData() {
  const fd = new FormData(form);
  const data = {};
  for (const [key, value] of fd.entries()) {
    data[key] = value;
  }
  return data;
}

function buildEmailMessage(data) {
  const lines = [
    '--- PROPERTY INFORMATION ---',
    `Property Address: ${data.propertyAddress || '-'}`,
    `Source: ${data.source || '-'}`,
    `Prospect / Showing Name: ${data.prospect || '-'}`,
    `Phone: ${data.phone || '-'}`,
    `Email: ${data.email || '-'}`,
    `Move-in Date / Lease Term: ${data.moveInDate || '-'}`,
    '',
    '--- HH ---',
    `Adults: ${data.adults || '-'}`,
    `Kids: ${data.kids || '-'}`,
    `Pets: ${data.pets || '-'}`,
    `Total HH Income: ${data.totalHouseholdIncome || '-'}`,
    `Smoking: ${data.smoking || '-'}`,
    `Vehicles: ${data.vehicles || '-'}`,
    '',
    '--- APPLICANTS ---'
  ];

  const applicantLabels = ['Main Applicant 1 / Prospect', 'Applicant 2', 'Co-Applicant 3', 'Co-Applicant 4'];
  for (let i = 1; i <= 4; i++) {
    lines.push(`${applicantLabels[i - 1]}: ${data[`applicant${i}_name`] || '-'}`);
    lines.push(`  Employer: ${data[`applicant${i}_employer`] || '-'}`);
    lines.push(`  Job Duration (Year/Month): ${data[`applicant${i}_jobDuration`] || '-'}`);
    lines.push(`  Emp (FT/PT): ${data[`applicant${i}_empType`] || '-'}`);
    lines.push(`  Income: ${data[`applicant${i}_income`] || '-'}`);
    lines.push(`  EI: ${data[`applicant${i}_ei`] || '-'}`);
    lines.push(`  CCB: ${data[`applicant${i}_ccb`] || '-'}`);
    lines.push(`  Credit Score: ${data[`applicant${i}_creditScore`] || '-'}`);
  }

  lines.push('', '--- ADDITIONAL ---');
  lines.push(`Reason for moving out from current place: ${data.reasonForMoving || '-'}`);
  lines.push(`Did you give proper move out notice? (Yes/No): ${data.moveOutNotice || '-'}`);
  lines.push(`Did you pay your rent on time? (Yes/No/Any missed payments): ${data.rentOnTime || '-'}`);
  lines.push(`Employment Stability / Notes: ${data.employmentStability || '-'}`);
  lines.push(`Overall Impression / Behaviour: ${data.overallConditionRight || '-'}`);
  lines.push(`Other Comments / Phone call summary: ${data.otherCommentsRight || '-'}`);
  lines.push(`Recommend to Apply: ${data.recommended || '-'}`);
  lines.push('', '--- SCREENING ---');
  lines.push(`Pre-screened by: ${data.preScreenedBy || '-'}`);
  lines.push(`Date: ${data.date || '-'}`);
  lines.push(`Extra Notes / Preferred Showing: ${data.notes || '-'}`);

  // \r\n = proper line breaks so email shows HOUSEHOLD & APPLICANTS line by line
  return lines.join('\r\n');
}

/** HTML version so line breaks show in Gmail/Outlook – use {{{ message_html }}} in EmailJS HTML template */
function buildEmailMessageHtml(data) {
  const plain = buildEmailMessage(data);
  return plain.replace(/\r\n/g, '<br>\n').replace(/\n/g, '<br>\n');
}

function showToast(message, type) {
  toast.textContent = message;
  toast.className = 'toast show ' + (type === 'error' ? 'error' : 'success');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

function setSubmitting(loading) {
  submitBtn.disabled = loading;
  submitBtn.textContent = loading ? 'Sending...' : 'Submit Form';
}

async function sendEmail(data) {
  const { serviceID, templateID, publicKey } = EMAIL_CONFIG;
  if (!serviceID || !templateID || !publicKey || serviceID === 'YOUR_SERVICE_ID') {
    showToast('Please set up EmailJS: add your Service ID, Template ID, and Public Key in script.js (see README).', 'error');
    return false;
  }

  const message = buildEmailMessage(data);
  const message_html = buildEmailMessageHtml(data);

  try {
    if (typeof emailjs === 'undefined') {
      showToast('EmailJS script failed to load. Check your connection.', 'error');
      return false;
    }
    emailjs.init(publicKey);
    await emailjs.send(serviceID, templateID, {
      from_name: data.prospect || 'Tenant Pre-Screening',
      reply_to: data.email || '',
      property_address: data.propertyAddress || '',
      message: message,
      message_html: message_html
    });
    return true;
  } catch (err) {
    console.error('EmailJS error:', err);
    showToast('Failed to send email: ' + (err.text || err.message || 'Unknown error'), 'error');
    return false;
  }
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = getFormData();
  setSubmitting(true);
  const ok = await sendEmail(data);
  setSubmitting(false);
  if (ok) {
    showToast('Form submitted! You will receive the data on your email.', 'success');
    form.reset();
  }
});

clearBtn.addEventListener('click', () => {
  form.reset();
  showToast('Form cleared.', 'success');
});
