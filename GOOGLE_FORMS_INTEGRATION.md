# How to Connect Your Feedback Form to Google Forms/Sheets

This guide explains how to connect your React feedback form to Google Forms/Sheets so that all submissions are automatically saved.

## Method 1: Google Apps Script Web App (Recommended)

This method creates a custom endpoint that receives form data and saves it to Google Sheets.

### Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it "DevFest 2025 Feedback"
4. Add headers in the first row:
   - `First Name`
   - `Last Name`
   - `Rating`
   - `Feedback`
   - `Timestamp`

### Step 2: Create Google Apps Script

1. In your Google Sheet, click **Extensions** → **Apps Script**
2. Delete any existing code and paste this:

```javascript
function doPost(e) {
  try {
    // Parse the incoming data
    const data = JSON.parse(e.postData.contents);
    
    // Get the active spreadsheet
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Append the data to the sheet
    sheet.appendRow([
      data.firstName || '',
      data.lastName || '',
      data.rating || 0,
      data.feedback || '',
      new Date()
    ]);
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({success: true}))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({success: false, error: error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Optional: Test function
function test() {
  const testData = {
    firstName: "Test",
    lastName: "User",
    rating: 5,
    feedback: "This is a test"
  };
  
  const mockEvent = {
    postData: {
      contents: JSON.stringify(testData)
    }
  };
  
  doPost(mockEvent);
}
```

3. Click **Save** (💾) and name your project "Feedback Form Handler"

### Step 3: Deploy as Web App

1. Click **Deploy** → **New deployment**
2. Click the gear icon ⚙️ next to "Select type" → **Web app**
3. Configure:
   - **Description**: "Feedback Form Endpoint"
   - **Execute as**: "Me"
   - **Who has access**: "Anyone" (or "Anyone with Google account" for more security)
4. Click **Deploy**
5. **Copy the Web App URL** (looks like: `https://script.google.com/macros/s/.../exec`)

### Step 4: Update Your React Form

Update the `handleSubmit` function in `src/components/FeedbackForm.jsx`:

```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  
  // Replace with your Google Apps Script Web App URL
  const GOOGLE_SCRIPT_URL = 'YOUR_WEB_APP_URL_HERE';
  
  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors', // Required for Google Apps Script
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData)
    });
    
    // Since we use no-cors, we can't read the response
    // But the data should be saved
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({
        firstName: '',
        lastName: '',
        rating: 0,
        feedback: ''
      });
      setSubmitted(false);
    }, 3000);
    
  } catch (error) {
    console.error('Error submitting form:', error);
    alert('There was an error submitting your feedback. Please try again.');
  }
};
```

### Step 5: Add Environment Variable (Optional but Recommended)

1. Create a `.env` file in your project root:
```
VITE_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
```

2. Update `FeedbackForm.jsx`:
```javascript
const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL;
```

3. Add `.env` to `.gitignore` (already done)

---

## Method 2: Using a Third-Party Service (Easier Setup)

### Option A: Formspree

1. Sign up at [Formspree.io](https://formspree.io)
2. Create a new form
3. Get your form endpoint
4. Update your form submission:

```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  
  const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData)
  });
  
  if (response.ok) {
    setSubmitted(true);
    // Reset form...
  }
};
```

### Option B: Netlify Forms

If you deploy to Netlify, you can use their form handling:

1. Add `netlify` attribute to your form:
```jsx
<form className="feedback-form" onSubmit={handleSubmit} netlify>
```

2. Add a hidden input:
```jsx
<input type="hidden" name="form-name" value="feedback" />
```

---

## Method 3: Direct Google Forms Integration (Limited)

Google Forms doesn't have a direct API, but you can:

1. Create a Google Form
2. Use Google Forms' pre-filled URL feature (limited to GET requests)
3. This method is not recommended for production use

---

## Security Considerations

1. **Rate Limiting**: Google Apps Script has quotas. Consider adding validation
2. **CORS**: Use `no-cors` mode for Google Apps Script
3. **Validation**: Always validate data on both client and server side
4. **Spam Protection**: Consider adding reCAPTCHA

### Adding reCAPTCHA (Optional)

1. Get reCAPTCHA keys from [Google reCAPTCHA](https://www.google.com/recaptcha)
2. Install: `npm install react-google-recaptcha`
3. Add to your form component

---

## Testing Your Integration

1. Fill out the form on your website
2. Check your Google Sheet - data should appear automatically
3. Verify all fields are being saved correctly

---

## Troubleshooting

### Data not appearing in Google Sheet?

- Check that the Web App is deployed with "Anyone" access
- Verify the URL is correct
- Check Apps Script execution logs: **View** → **Execution log**
- Ensure headers match in your Google Sheet

### CORS Errors?

- Use `mode: 'no-cors'` in fetch (but you won't get response)
- Or deploy a proxy server
- Or use a service like Formspree

### Rate Limit Errors?

- Google Apps Script has daily quotas
- Consider adding delays between submissions
- Or use a paid service for higher limits

---

## Next Steps

1. **Set up email notifications**: Modify the Apps Script to send emails on new submissions
2. **Add data validation**: Ensure data quality before saving
3. **Create a dashboard**: Use Google Sheets charts to visualize feedback
4. **Export data**: Set up periodic exports to CSV/Excel

---

## Example: Enhanced Google Apps Script with Email Notifications

```javascript
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Validate data
    if (!data.firstName || !data.lastName || !data.feedback) {
      throw new Error('Missing required fields');
    }
    
    // Save to sheet
    sheet.appendRow([
      data.firstName,
      data.lastName,
      data.rating,
      data.feedback,
      new Date()
    ]);
    
    // Optional: Send email notification
    const email = Session.getActiveUser().getEmail();
    const subject = `New Feedback from ${data.firstName} ${data.lastName}`;
    const body = `
      New feedback submission:
      
      Name: ${data.firstName} ${data.lastName}
      Rating: ${data.rating}/5
      Feedback: ${data.feedback}
    `;
    
    MailApp.sendEmail(email, subject, body);
    
    return ContentService
      .createTextOutput(JSON.stringify({success: true}))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false, 
        error: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

---

## Resources

- [Google Apps Script Documentation](https://developers.google.com/apps-script)
- [Google Sheets API](https://developers.google.com/sheets/api)
- [Formspree Documentation](https://formspree.io/documentation)
- [Netlify Forms](https://docs.netlify.com/forms/setup/)

---

**Need Help?** Check the troubleshooting section or review the Google Apps Script execution logs for detailed error messages.

first name "entry.369649067"
last name "entry.1036716491"
globaaaa "entry.2034173351"
text paragraphe "entry.2140834125"