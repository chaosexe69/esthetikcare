import { NextRequest } from "next/server"
import { z } from "zod"
import { resend } from "@/lib/resend"

const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  phone: z.string().min(1, "Phone is required"),
  email: z.string().email("Invalid email"),
  treatment: z.string().optional(),
  preferredDate: z.string().optional(),
  message: z.string().min(1, "Message is required"),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const data = contactSchema.parse(body)
    const isBooking = body._type === "booking"

    const subject = isBooking
      ? `New Appointment Booking from ${data.name} — Esthetik Care`
      : `New Contact Inquiry from ${data.name} — Esthetik Care`

    const treatmentLine = data.treatment ? `\nPreferred Treatment: ${data.treatment}` : ""
    const dateLine = data.preferredDate ? `\nPreferred Date: ${data.preferredDate}` : ""

    const htmlContent = `
      <h2>${isBooking ? "📅 New Appointment Booking" : "✉️ New Contact Inquiry"}</h2>
      <table style="border-collapse:collapse;width:100%;max-width:600px;font-family:sans-serif;">
        <tr><td style="padding:8px 12px;border-bottom:1px solid #e2d9cc;font-weight:600;color:#1e293b;">Name</td><td style="padding:8px 12px;border-bottom:1px solid #e2d9cc;">${data.name}</td></tr>
        <tr><td style="padding:8px 12px;border-bottom:1px solid #e2d9cc;font-weight:600;color:#1e293b;">Phone</td><td style="padding:8px 12px;border-bottom:1px solid #e2d9cc;">${data.phone}</td></tr>
        <tr><td style="padding:8px 12px;border-bottom:1px solid #e2d9cc;font-weight:600;color:#1e293b;">Email</td><td style="padding:8px 12px;border-bottom:1px solid #e2d9cc;">${data.email}</td></tr>
        ${data.treatment ? `<tr><td style="padding:8px 12px;border-bottom:1px solid #e2d9cc;font-weight:600;color:#1e293b;">Treatment</td><td style="padding:8px 12px;border-bottom:1px solid #e2d9cc;">${data.treatment}</td></tr>` : ""}
        ${data.preferredDate ? `<tr><td style="padding:8px 12px;border-bottom:1px solid #e2d9cc;font-weight:600;color:#1e293b;">Preferred Date</td><td style="padding:8px 12px;border-bottom:1px solid #e2d9cc;">${data.preferredDate}</td></tr>` : ""}
        <tr><td style="padding:8px 12px;border-bottom:1px solid #e2d9cc;font-weight:600;color:#1e293b;">Message</td><td style="padding:8px 12px;border-bottom:1px solid #e2d9cc;">${data.message}</td></tr>
      </table>
    `

    const { error } = await resend.emails.send({
      from: "Esthetik Care <onboarding@resend.dev>",
      to: [process.env.CONTACT_EMAIL || "info@esthetikcare.in"],
      subject,
      html: htmlContent,
      replyTo: data.email,
    })

    if (error) {
      console.error("Resend error:", error)
      return Response.json(
        { error: "Failed to send message. Please try again later." },
        { status: 500 }
      )
    }

    return Response.json({ success: true })
  } catch (err) {
    if (err instanceof z.ZodError) {
      return Response.json(
        { error: "Invalid form data", details: err.issues },
        { status: 400 }
      )
    }

    console.error("Contact API error:", err)
    return Response.json(
      { error: "Something went wrong. Please try again later." },
      { status: 500 }
    )
  }
}
