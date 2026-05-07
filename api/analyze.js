import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export default async function handler(request, response) {
  if (request.method !== "POST") {
    return response.status(405).json({ error: "Method not allowed" });
  }

  try {
    const {
      companyName,
      contactName,
      dealValue,
      salesNotes,
      repQuestion
    } = request.body || {};

    const hasAnyInput =
      companyName ||
      contactName ||
      dealValue ||
      salesNotes ||
      repQuestion;

    if (!hasAnyInput) {
      return response.status(400).json({
        error: "At least one deal field is required."
      });
    }

    const usableSalesNotes = salesNotes && String(salesNotes).trim()
      ? salesNotes
      : `Deal information provided:
Company / Account: ${companyName || "Not provided"}
Main Contact: ${contactName || "Not provided"}
Estimated Deal Value: ${dealValue || "Not provided"}
Revenue Question: ${repQuestion || "What should the sales team do next?"}

No detailed sales notes were provided. Generate structured revenue intelligence from the available fields and clearly identify what should be confirmed next.`;

    const prompt = `
You are an elite AI Revenue Intelligence Assistant for a B2B sales organization.

Your job:
Analyze customer conversation notes and turn them into structured deal intelligence.

Company / Account:
${companyName || "Not provided"}

Main Contact:
${contactName || "Not provided"}

Estimated Deal Value:
${dealValue || "Not provided"}

Sales Rep Question:
${repQuestion || "What should the sales team do next?"}

Customer Conversation Notes:
${usableSalesNotes}

Return only valid JSON.
Do not include markdown.
Do not include commentary outside JSON.

JSON schema:
{
  "dealHealthScore": number from 1 to 100,
  "dealHealthLabel": "short label",
  "opportunityStage": "short stage",
  "riskLevel": "Low | Medium | High",
  "pipelineStatus": "short movement recommendation",
  "activePipelineStage": "Lead | Qualified | Proposal | Decision | Closed",
  "painPoints": ["specific customer pain point", "specific customer pain point", "specific customer pain point"],
  "buyingSignals": ["specific buying signal", "specific buying signal", "specific buying signal"],
  "objections": ["specific objection or risk", "specific objection or risk", "specific objection or risk"],
  "nextBestAction": "clear next best action for the sales team",
  "crmNote": "CRM-ready note with account summary, pain, signals, risks, and next step",
  "followUpEmail": "professional stakeholder-ready follow-up email with subject line and clean spacing",
  "tasks": [
    {
      "title": "task title",
      "owner": "owner role",
      "priority": "High | Medium | Low",
      "status": "Ready | In Progress | Needs Review | Next"
    }
  ],
  "timeline": [
    {
      "timing": "Today | Next 3 Days | Next Week | 30-Day Pilot etc.",
      "action": "timeline action"
    }
  ],
  "executiveSummary": "short executive summary of the deal, opportunity, risk, and recommended move"
}

Make the output realistic, recruiter-facing, and suitable for a polished AI Solutions Engineering demo.
`;

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.35,
      messages: [
        {
          role: "system",
          content:
            "You are a precise revenue intelligence and sales operations analyst. You return only valid JSON."
        },
        {
          role: "user",
          content: prompt
        }
      ]
    });

    const content = completion.choices?.[0]?.message?.content || "{}";
    const cleanContent = content
      .replace(/^```json/i, "")
      .replace(/^```/i, "")
      .replace(/```$/i, "")
      .trim();

    const parsed = JSON.parse(cleanContent);

    return response.status(200).json(parsed);
  } catch (error) {
    console.error("Revenue analysis error:", error);

    return response.status(500).json({
      error: "Failed to analyze revenue intelligence.",
      details: error.message
    });
  }
}