import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface ContactRequest {
  name: string;
  company?: string;
  email: string;
  message: string;
  subject?: string;
  phone?: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const data: ContactRequest = await req.json();

    // Validate required fields
    if (!data.name || !data.email || !data.message) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        {
          status: 400,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    // Get Resend API key from environment
    const resendApiKey = Deno.env.get("RESEND_API_KEY");

    if (!resendApiKey) {
      console.error("RESEND_API_KEY not configured");

      // Fallback: Return success but log the data
      console.log("Email data:", JSON.stringify(data, null, 2));

      return new Response(
        JSON.stringify({
          success: true,
          message: "Email logged successfully (Resend not configured)"
        }),
        {
          status: 200,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    // Send email using Resend
    const emailBody = `
      <h2>Nauja užklausa iš ISON LT svetainės</h2>
      <p><strong>Vardas:</strong> ${data.name}</p>
      ${data.company ? `<p><strong>Įmonė:</strong> ${data.company}</p>` : ""}
      <p><strong>El. paštas:</strong> ${data.email}</p>
      ${data.phone ? `<p><strong>Telefonas:</strong> ${data.phone}</p>` : ""}
      <p><strong>Žinutė:</strong></p>
      <p>${data.message.replace(/\n/g, "<br>")}</p>
    `;

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "ISON LT <onboarding@resend.dev>", // Default Resend sender
        to: ["info@ison.lt"],
        reply_to: data.email,
        subject: data.subject || "ISON LT užklausa iš svetainės",
        html: emailBody,
      }),
    });

    const resendData = await resendResponse.json();

    if (!resendResponse.ok) {
      console.error("Resend error:", resendData);
      throw new Error("Failed to send email via Resend");
    }

    return new Response(
      JSON.stringify({ success: true, data: resendData }),
      {
        status: 200,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Error processing request:", error);

    return new Response(
      JSON.stringify({
        error: "Internal server error",
        details: error.message
      }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});