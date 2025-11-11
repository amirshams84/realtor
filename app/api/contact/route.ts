import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, phone, email, message, consent } = body

    // Validate required fields
    if (!name || !phone || !email || !message || !consent) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // NOTE: Email service not implemented yet
    // To implement email functionality, choose one of these options:
    // 1. Use a service like SendGrid, Resend, or Nodemailer
    // 2. Use a form service like Formspree, FormSubmit, or Web3Forms
    // 3. Set up your own SMTP server
    //
    // Example implementation:
    // const emailContent = `New Contact Form Submission:\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nMessage: ${message}\nConsent: ${consent ? 'Yes' : 'No'}`
    // await sendEmail({ to: 'info@abbas-team.com', subject: 'New Contact Form Submission', body: emailContent })
    
    // For now, form submissions are accepted but emails are not sent
    // Consider storing submissions in a database or implementing email service later

    return NextResponse.json(
      { message: 'Form submitted successfully' },
      { status: 200 }
    )
  } catch (error) {
    // Log error only in development
    if (process.env.NODE_ENV === 'development') {
      console.error('Error processing contact form:', error)
    }
    return NextResponse.json(
      { error: 'Failed to process form submission' },
      { status: 500 }
    )
  }
}

