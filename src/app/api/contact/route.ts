import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      fullName,
      email,
      company,
      budgetRange,
      projectType,
      projectDescription,
    } = body;

    // Validate required fields
    if (!fullName || !email || !projectType || !projectDescription) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // Validate SMTP configuration early (avoid confusing runtime errors)
    const {
      SMTP_HOST,
      SMTP_PORT,
      SMTP_SECURE,
      SMTP_USER,
      SMTP_PASSWORD,
      SMTP_FROM,
      CONTACT_TO,
    } = process.env;

    if (
      !SMTP_HOST ||
      !SMTP_USER ||
      !SMTP_PASSWORD ||
      !SMTP_FROM ||
      !CONTACT_TO
    ) {
      return NextResponse.json(
        { error: "Email service is not configured" },
        { status: 500 },
      );
    }

    // Create transporter with SMTP settings
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number.parseInt(SMTP_PORT || "587", 10),
      secure: SMTP_SECURE === "true", // true for 465, false for other ports
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASSWORD,
      },
    });

    // Email content
    const mailOptions = {
      from: SMTP_FROM,
      to: CONTACT_TO,
      subject: `New Project Inquiry from ${fullName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #FF5F00;">New Project Inquiry</h2>
          
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0;">Contact Information</h3>
            <p><strong>Name:</strong> ${fullName}</p>
            <p><strong>Email:</strong> ${email}</p>
            ${company ? `<p><strong>Company:</strong> ${company}</p>` : ""}
            ${budgetRange ? `<p><strong>Budget Range:</strong> ${budgetRange}</p>` : ""}
          </div>
          
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0;">Project Details</h3>
            <p><strong>Project Type:</strong> ${projectType}</p>
            <p><strong>Description:</strong></p>
            <p style="white-space: pre-wrap;">${projectDescription}</p>
          </div>
          
          <p style="color: #666; font-size: 12px; margin-top: 30px;">
            This inquiry was submitted via the Clentro website contact form.
          </p>
        </div>
      `,
      text: `
New Project Inquiry from ${fullName}

Contact Information:
- Name: ${fullName}
- Email: ${email}
${company ? `- Company: ${company}` : ""}
${budgetRange ? `- Budget Range: ${budgetRange}` : ""}

Project Details:
- Project Type: ${projectType}
- Description: ${projectDescription}
      `,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    // Optional: Send confirmation email to the user
    const confirmationEmail = {
      from: SMTP_FROM,
      to: email,
      subject: "We received your project inquiry - Clentro",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #FF5F00;">Thank you for reaching out!</h2>
          
          <p>Hi ${fullName},</p>
          
          <p>We've received your project inquiry and will respond within 24 hours with next steps.</p>
          
          <p>In the meantime, feel free to check out our <a href="https://clentro.io/methodology" style="color: #FF5F00;">Ship Fast Methodology</a> to learn more about how we work.</p>
          
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 30px 0;">
            <h3 style="margin-top: 0;">Your Inquiry Summary</h3>
            <p><strong>Project Type:</strong> ${projectType}</p>
            ${budgetRange ? `<p><strong>Budget Range:</strong> ${budgetRange}</p>` : ""}
          </div>
          
          <p>Best regards,<br/>The Clentro Team</p>
          
          <hr style="border: none; border-top: 1px solid #ddd; margin: 30px 0;" />
          
          <p style="color: #666; font-size: 12px;">
            <strong>Contact us:</strong><br/>
            Email: <a href="mailto:${CONTACT_TO}" style="color: #FF5F00;">${CONTACT_TO}</a>
          </p>
        </div>
      `,
    };

    await transporter.sendMail(confirmationEmail);

    return NextResponse.json(
      { message: "Email sent successfully" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 },
    );
  }
}
