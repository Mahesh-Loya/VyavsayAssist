import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

const model = genAI.getGenerativeModel({
  model: 'gemini-1.5-flash',
  generationConfig: {
    temperature: 0.3,
    maxOutputTokens: 1024,
  },
});

export async function callGemini(prompt: string): Promise<string> {
  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text().trim();
  } catch (error) {
    console.error('Gemini API error:', error);
    throw new Error('AI processing failed. Please try again.');
  }
}

const SUMMARIZE_PROMPT = (emailBody: string, subject: string) => `
You are an AI assistant for a business email management app.

Summarize the following email in exactly 2-3 concise sentences.
Focus on: who sent it, what they want or need, and any deadlines mentioned.
Do not include greetings or sign-offs.
Return ONLY the summary text, no labels or formatting.

Subject: ${subject}

Email Body:
${emailBody}
`;

const CATEGORIZE_PROMPT = (emailBody: string, subject: string) => `
You are an AI assistant for a business email management app.

Classify the following email into EXACTLY ONE of these categories:
- pricing     : quotes, invoices, pricing questions, payment issues
- meeting     : meeting requests, scheduling, calendar invites, calls
- support     : customer complaints, bug reports, help requests, issues
- project_update : status updates, progress reports, milestones, deliverables
- general     : everything else

Return ONLY the category keyword (e.g., "pricing") with no explanation.

Subject: ${subject}

Email Body:
${emailBody}
`;

const PRIORITIZE_PROMPT = (emailBody: string, subject: string) => `
You are an AI assistant for a business email management app.

Determine the priority of the following email.

Priority levels:
- urgent : requires response within 24 hours, contains words like "ASAP", "urgent", "critical", "deadline today", "immediately", legal or financial risks
- normal : requires response within 2-3 days, regular business communication
- low    : no time pressure, FYIs, newsletters, informational emails

Return ONLY one word: "urgent", "normal", or "low".

Subject: ${subject}

Email Body:
${emailBody}
`;

const EXTRACT_TASKS_PROMPT = (emailBody: string, subject: string) => `
You are an AI assistant for a business email management app.

Extract all actionable tasks from the following email.
A task is something the recipient needs to DO (not just read or know).

Return a JSON array of tasks. Each task must have:
- "title": short action phrase (max 60 chars), start with a verb
- "description": more detail about the task (1-2 sentences)
- "dueDate": ISO date string "YYYY-MM-DD" if mentioned, otherwise null

If no tasks are found, return an empty array: []

Return ONLY valid JSON, no markdown, no explanation.

Subject: ${subject}

Email Body:
${emailBody}
`;

const PROFESSIONAL_REPLY_PROMPT = (
  emailBody: string,
  subject: string,
  summary: string
) => `
You are an AI assistant helping a business owner write professional email replies.

Write a professional, polite, and formal reply to the following email.
Guidelines:
- Start with "Dear [Name]," or "Hello [Name],"
- Acknowledge their request or concern
- Provide a clear, helpful response
- Use formal business language
- End with "Best regards," or "Sincerely,"
- Length: 3-5 sentences
- Do not use placeholders like [Your Name] — leave the sign-off as just the closing

Email Summary: ${summary}
Subject: ${subject}

Original Email:
${emailBody}
`;

const FRIENDLY_REPLY_PROMPT = (
  emailBody: string,
  subject: string,
  summary: string
) => `
You are an AI assistant helping a business owner write warm, friendly email replies.

Write a warm and conversational reply to the following email.
Guidelines:
- Start with "Hi [Name]!" or "Hey [Name],"
- Be enthusiastic and approachable
- Use conversational language, contractions are fine
- Keep it positive and helpful
- End with "Thanks," or "Cheers," or "Looking forward to it!"
- Length: 3-5 sentences

Email Summary: ${summary}
Subject: ${subject}

Original Email:
${emailBody}
`;

const BRIEF_REPLY_PROMPT = (
  emailBody: string,
  subject: string,
  summary: string
) => `
You are an AI assistant helping a business owner write quick, to-the-point email replies.

Write a concise reply to the following email.
Guidelines:
- Get straight to the point — no fluff
- Maximum 2-3 sentences
- Still polite but no lengthy formalities
- Address the core request only
- No opening salutation needed, or use a single "Hi,"

Email Summary: ${summary}
Subject: ${subject}

Original Email:
${emailBody}
`;

export async function generateReplyForTone(
  email: { subject: string; body: string },
  summary: string,
  tone: 'professional' | 'friendly' | 'brief',
  additionalContext?: string
): Promise<string> {
  let prompt: string;
  const body = additionalContext
    ? `${email.body}\n\nAdditional context: ${additionalContext}`
    : email.body;

  if (tone === 'professional') {
    prompt = PROFESSIONAL_REPLY_PROMPT(body, email.subject, summary);
  } else if (tone === 'friendly') {
    prompt = FRIENDLY_REPLY_PROMPT(body, email.subject, summary);
  } else {
    prompt = BRIEF_REPLY_PROMPT(body, email.subject, summary);
  }

  return callGemini(prompt);
}

import type { EmailCategory, EmailPriority } from '@/types/email';

export async function processEmail(email: {
  subject: string;
  body: string;
}): Promise<{
  summary: string;
  category: EmailCategory;
  priority: EmailPriority;
  tasks: Array<{ title: string; description: string; dueDate: string | null }>;
  replies: { professional: string; friendly: string; brief: string };
}> {
  const [summary, category, priority, tasksRaw] = await Promise.all([
    callGemini(SUMMARIZE_PROMPT(email.body, email.subject)),
    callGemini(CATEGORIZE_PROMPT(email.body, email.subject)),
    callGemini(PRIORITIZE_PROMPT(email.body, email.subject)),
    callGemini(EXTRACT_TASKS_PROMPT(email.body, email.subject)),
  ]);

  let tasks: Array<{ title: string; description: string; dueDate: string | null }> = [];
  try {
    tasks = JSON.parse(tasksRaw.replace(/```json\n?|```/g, '').trim());
  } catch {
    tasks = [];
  }

  const [professional, friendly, brief] = await Promise.all([
    callGemini(PROFESSIONAL_REPLY_PROMPT(email.body, email.subject, summary)),
    callGemini(FRIENDLY_REPLY_PROMPT(email.body, email.subject, summary)),
    callGemini(BRIEF_REPLY_PROMPT(email.body, email.subject, summary)),
  ]);

  return {
    summary,
    category: category.toLowerCase().trim() as EmailCategory,
    priority: priority.toLowerCase().trim() as EmailPriority,
    tasks,
    replies: { professional, friendly, brief },
  };
}
