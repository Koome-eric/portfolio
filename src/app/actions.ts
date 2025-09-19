"use server";

import { z } from "zod";
import nodemailer from "nodemailer";
import { orderExperienceTimeline as orderExperienceTimelineFlow } from "@/ai/flows/experience-timeline-ordering";
import { generateSkillsSummary as generateSkillsSummaryFlow } from "@/ai/flows/skills-section-summary";
import { config } from "dotenv";

config();

/* -------------------------------
   Experience Timeline Action
--------------------------------- */
const experienceSchema = z.object({
  title: z.string(),
  company: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  description: z.string(),
});

export type Experience = z.infer<typeof experienceSchema>;

const reorderExperienceSchema = z.object({
  experiences: z.array(experienceSchema),
  keywords: z.string(),
});

export async function reorderExperience(
  input: z.infer<typeof reorderExperienceSchema>
): Promise<Experience[]> {
  const validatedInput = reorderExperienceSchema.parse(input);
  return await orderExperienceTimelineFlow(validatedInput);
}

/* -------------------------------
   Skills Summary Action
--------------------------------- */
const skillsSummarySchema = z.object({
  skills: z.string(),
});

export async function getSkillsSummary(
  input: z.infer<typeof skillsSummarySchema>
): Promise<{ summary: string }> {
  const validatedInput = skillsSummarySchema.parse(input);
  const result = await generateSkillsSummaryFlow(validatedInput);
  return result;
}

/* -------------------------------
   Contact Form Action (Nodemailer)
--------------------------------- */
const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

export async function submitContactForm(values: z.infer<typeof contactFormSchema>) {
  const validatedValues = contactFormSchema.parse(values);

  // Make sure environment variables are set
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.error("EMAIL_USER or EMAIL_PASS is not set in environment.");
    throw new Error("Server configuration error: Email credentials not set.");
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: "erickomee4195@gmail.com", // <-- where messages are sent
      subject: `New Contact Form Submission from ${validatedValues.name}`,
      text: `
Name: ${validatedValues.name}
Email: ${validatedValues.email}

Message:
${validatedValues.message}
      `,
      replyTo: validatedValues.email,
    });

    return { success: true, message: "Message sent successfully!" };
  } catch (error) {
    console.error("Email sending failed:", error);
    throw new Error("Failed to send email");
  }
}
