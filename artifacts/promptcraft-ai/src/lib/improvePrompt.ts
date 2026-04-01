export type PromptTemplate = "general" | "blog" | "youtube" | "coding" | "marketing" | "creative";
export type ToneType = "professional" | "conversational" | "persuasive" | "educational" | "creative";

const templateContexts: Record<PromptTemplate, string> = {
  general: "general AI assistant",
  blog: "content writer and SEO expert",
  youtube: "YouTube content creator and video strategist",
  coding: "senior software engineer and technical architect",
  marketing: "digital marketing strategist and copywriter",
  creative: "creative director and storyteller",
};

const toneDescriptions: Record<ToneType, string> = {
  professional: "formal, precise, and authoritative",
  conversational: "friendly, approachable, and easy-to-understand",
  persuasive: "compelling, benefit-focused, and action-oriented",
  educational: "clear, structured, and teaching-oriented with examples",
  creative: "imaginative, expressive, and unconventional",
};

const templateExamples: Record<PromptTemplate, string> = {
  general: "Provide a comprehensive, well-structured response with clear sections, examples where applicable, and actionable takeaways.",
  blog: "Structure the content with an engaging introduction, clear H2/H3 subheadings, bullet points for readability, and a strong call-to-action conclusion. Optimize naturally for relevant keywords.",
  youtube: "Include a compelling hook for the first 15 seconds, suggest chapter timestamps, recommend visual transitions, and provide engagement prompts (questions to ask viewers, call-to-action).",
  coding: "Provide clean, commented code with TypeScript types where applicable. Include error handling, edge cases, and a brief explanation of the approach. Follow SOLID principles.",
  marketing: "Apply the AIDA framework (Attention, Interest, Desire, Action). Include power words, address objections, and end with a clear CTA. Provide multiple headline variations.",
  creative: "Break conventional structure. Use vivid sensory details, varied sentence rhythm, and unexpected angles. Prioritize emotional resonance and originality.",
};

export function improvePrompt(
  rawPrompt: string,
  template: PromptTemplate = "general",
  tone: ToneType = "professional"
): string {
  const trimmed = rawPrompt.trim();
  if (!trimmed) return "";

  const role = templateContexts[template];
  const toneDesc = toneDescriptions[tone];
  const outputFormat = templateExamples[template];

  const lines = [
    `**Role:**`,
    `Act as an expert ${role} with 10+ years of professional experience. You have deep expertise in your domain and consistently produce high-quality, impactful work.`,
    ``,
    `**Task:**`,
    `${trimmed}`,
    ``,
    `**Context:**`,
    `The user needs a thorough, accurate, and well-structured response. Assume the reader has basic familiarity with the topic but may not be an expert. Prioritize clarity, depth, and practical value.`,
    ``,
    `**Tone & Style:**`,
    `Write in a ${toneDesc} tone. Avoid jargon unless necessary, and when used, briefly define it. Be direct and avoid filler phrases like "certainly" or "of course".`,
    ``,
    `**Output Format:**`,
    outputFormat,
    ``,
    `**Constraints:**`,
    `- Be specific and concrete — avoid vague generalities`,
    `- Provide actionable insights, not just theory`,
    `- If listing items, use no more than 7 per list for readability`,
    `- If the task requires steps, number them clearly and explain each one`,
    `- End with a practical summary or key takeaway`,
  ];

  return lines.join("\n");
}

export interface PromptHistory {
  id: string;
  original: string;
  improved: string;
  template: PromptTemplate;
  tone: ToneType;
  timestamp: Date;
}

export function saveToHistory(history: PromptHistory[]): void {
  try {
    localStorage.setItem("promptcraft_history", JSON.stringify(history));
  } catch {
  }
}

export function loadFromHistory(): PromptHistory[] {
  try {
    const raw = localStorage.getItem("promptcraft_history");
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return parsed.map((item: PromptHistory) => ({
      ...item,
      timestamp: new Date(item.timestamp),
    }));
  } catch {
    return [];
  }
}
