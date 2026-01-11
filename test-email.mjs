// Test script to send email via Supabase Edge Function

const SUPABASE_URL = 'https://alqlkogiyempjmfzdztz.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFscWxrb2dpeWVtcGptZnpkenR6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEyNDExNDUsImV4cCI6MjA3NjgxNzE0NX0.mwFpVF29I45vCuOKqpuIiUQWeE1nP8E9698e181tPhs';

async function testEmail() {
  console.log('🚀 Testing email sending functionality...\n');

  const testData = {
    name: 'Test User',
    company: 'ISON LT Test',
    email: 'test@example.com',
    phone: '+370 600 00000',
    message: 'This is a test email from ISON LT website contact form. If you receive this, the email functionality is working correctly!',
    subject: 'TEST: ISON LT kontaktų formos testas'
  };

  try {
    console.log('📧 Sending test email to info@ison.lt...');
    console.log('Data:', JSON.stringify(testData, null, 2));
    console.log('');

    const response = await fetch(`${SUPABASE_URL}/functions/v1/send-contact-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      },
      body: JSON.stringify(testData),
    });

    const result = await response.json();

    if (response.ok) {
      console.log('✅ SUCCESS! Email sent successfully!');
      console.log('Response:', JSON.stringify(result, null, 2));
      console.log('\n📬 Check info@ison.lt for the test email!');
    } else {
      console.error('❌ FAILED! Email sending failed.');
      console.error('Status:', response.status);
      console.error('Error:', JSON.stringify(result, null, 2));
    }
  } catch (error) {
    console.error('❌ ERROR! Exception occurred:');
    console.error(error);
  }
}

testEmail();
