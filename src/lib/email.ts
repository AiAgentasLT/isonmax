export interface EmailData {
  name: string;
  company?: string;
  email: string;
  message: string;
  subject?: string;
  phone?: string;
}

export async function sendEmail(data: EmailData): Promise<boolean> {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    console.error('Supabase configuration missing');
    fallbackToMailto(data);
    return true;
  }

  try {
    const response = await fetch(`${supabaseUrl}/functions/v1/send-contact-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${supabaseAnonKey}`,
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Email send error:', errorData);
      throw new Error('Failed to send email');
    }

    const result = await response.json();
    console.log('Email sent successfully:', result);
    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    // Fall back to mailto if API fails
    fallbackToMailto(data);
    return true;
  }
}

function fallbackToMailto(data: EmailData) {
  const subject = encodeURIComponent(data.subject || 'ISON LT užklausa iš svetainės');
  const body = encodeURIComponent(
    `Vardas: ${data.name}\n` +
    `Įmonė: ${data.company || 'Nenurodyta'}\n` +
    `El. paštas: ${data.email}\n` +
    (data.phone ? `Telefonas: ${data.phone}\n` : '') +
    `\nŽinutė:\n${data.message}`
  );

  window.location.href = `mailto:info@ison.lt?subject=${subject}&body=${body}`;
}