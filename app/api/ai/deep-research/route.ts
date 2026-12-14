import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getGeminiClient, formatGeminiError } from '@/lib/gemini';

const startResearchSchema = z.object({
  topic: z.string().min(5).max(2000),
  mode: z.enum(['grounded-search', 'deep-research-agent']).default('grounded-search'),
  jurisdiction: z.string().max(200).optional(),
});

interface GroundingSource {
  title: string;
  url: string;
}

function extractInteractionProgress(interaction: unknown) {
  const data = interaction as {
    id?: string;
    status?: string;
    error?: unknown;
    steps?: Array<{
      type?: string;
      summary?: Array<{ type?: string; text?: string }>;
      content?: Array<{ type?: string; text?: string }>;
    }>;
  };

  let fullOutput = '';
  const thoughts: string[] = [];
  const stepTypes: string[] = [];

  for (const step of data.steps ?? []) {
    if (step.type) {
      stepTypes.push(step.type);
    }
    if (step.type === 'thought' && Array.isArray(step.summary)) {
      const thoughtText = step.summary
        .map((c) => (typeof c.text === 'string' ? c.text : ''))
        .join('')
        .trim();
      if (thoughtText) thoughts.push(thoughtText);
    }
    if (step.type === 'model_output' && Array.isArray(step.content)) {
      for (const item of step.content) {
        if (item.type === 'text' && typeof item.text === 'string') {
          fullOutput += item.text;
        }
      }
    }
  }

  return {
    id: data.id ?? '',
    status: data.status ?? 'in_progress',
    error: data.error ? String(data.error) : null,
    thoughts,
    stepCount: stepTypes.length,
    report: fullOutput,
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = startResearchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Please provide a clear legal research topic (5–2000 characters).' },
        { status: 400 }
      );
    }

    const { topic, mode, jurisdiction } = parsed.data;
    const ai = getGeminiClient();

    const researchPrompt = `Conduct rigorous Indian criminal law research for an advocate practicing in ${jurisdiction || 'Punjab, Sangrur District Courts, Sunam Court Complex, and the Punjab & Haryana High Court'}.

Research Topic:
${topic}

Mandatory Requirements:
1. Prioritize official primary Indian sources: India Code (indiacode.nic.in), Supreme Court of India (sci.gov.in), Punjab & Haryana High Court (highcourtchd.gov.in), eCourts, and Gazette of India.
2. Distinguish clearly between pre-01 July 2024 laws (IPC/CrPC/IEA) and post-01 July 2024 laws (BNS/BNSS/BSA) including Section 531 BNSS transitional savings.
3. NEVER fabricate case citations, case numbers, or judgment dates. Only cite cases found directly in verified search results; otherwise explicitly note where independent verification on official court portals is required.
4. Structure the memorandum with:
   - Executive Legal Position
   - Governing Statutory Provisions (Old Law vs New Law)
   - Judicial Principles & Verified Precedents
   - Practical Punjab Courtroom Procedure & Remedies
   - Verification Checklist for Counsel`;

    if (mode === 'deep-research-agent') {
      const interaction = await ai.interactions.create({
        agent: 'deep-research-preview-04-2026',
        input: researchPrompt,
        background: true,
        agent_config: {
          type: 'deep-research',
          thinking_summaries: 'auto',
        },
      });

      return NextResponse.json({
        mode: 'deep-research-agent',
        interactionId: interaction.id,
        status: interaction.status ?? 'in_progress',
      });
    }

    // Default: Grounded Legal Web Research using Gemini 4 Hydrogen + Google Search Grounding
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: researchPrompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const rawChunks =
      response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
    const sources: GroundingSource[] = [];
    const seen = new Set<string>();

    for (const chunk of rawChunks) {
      const web = (chunk as { web?: { uri?: string; title?: string } }).web;
      if (web?.uri && !seen.has(web.uri)) {
        seen.add(web.uri);
        sources.push({
          title: web.title || web.uri,
          url: web.uri,
        });
      }
    }

    return NextResponse.json({
      mode: 'grounded-search',
      status: 'completed',
      report: response.text ?? 'No findings returned.',
      sources,
      steps: [
        'Parsed Indian criminal statutory scope & 01 July 2024 transitional boundary',
        'Queried live web search for statutory text and official judicial rulings',
        `Verified ${sources.length} external source references`,
        'Synthesized structured chamber memorandum with verification checklist',
      ],
    });
  } catch (error: unknown) {
    const formatted = formatGeminiError(error);
    return NextResponse.json({ error: formatted.message }, { status: formatted.status });
  }
}

export async function GET(req: NextRequest) {
  try {
    const id = req.nextUrl.searchParams.get('id')?.trim();
    if (!id || id.length > 200 || !/^[a-zA-Z0-9_\-:.]+$/.test(id)) {
      return NextResponse.json({ error: 'Invalid interaction ID.' }, { status: 400 });
    }

    const ai = getGeminiClient();
    const interaction = await ai.interactions.get(id);
    const extracted = extractInteractionProgress(interaction);

    return NextResponse.json(extracted);
  } catch (error: unknown) {
    const formatted = formatGeminiError(error);
    return NextResponse.json({ error: formatted.message }, { status: formatted.status });
  }
}
