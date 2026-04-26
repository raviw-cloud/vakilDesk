import { NextRequest, NextResponse } from 'next/server';

const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;
const ANTHROPIC_API_URL = 'https://api.anthropic.com/v1/messages';

export async function POST(request: NextRequest) {
  try {
    // Validate API key
    if (!ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: 'API key not configured' },
        { status: 500 }
      );
    }

    // Parse request body
    const body = await request.json();
    const { contract } = body;

    if (!contract || typeof contract !== 'string') {
      return NextResponse.json(
        { error: 'Invalid request: contract text required' },
        { status: 400 }
      );
    }

    // Prepare Claude API request
    const prompt = `You are an AI Legal Advisor specialized in Indian contract law. Analyze the following contract and provide a detailed risk assessment under Indian law frameworks including ICA 1872, DPDP Act 2023, IT Act 2000, GST Law, and BNS/BNSS/BSA 2023.

Return your analysis as a JSON object with these exact fields:
{
  "riskScore": <number 1-10>,
  "summary": "<one sentence risk summary>",
  "highRiskClauses": [
    {
      "clause": "<clause name>",
      "risk": "<what's the risk>",
      "exposure": "<₹ amount or estimate>"
    }
  ],
  "missingProtections": ["<protection 1>", "<protection 2>"],
  "enforceabilityIssues": ["<issue 1>", "<issue 2>"],
  "negotiationPoints": ["<talking point 1>", "<talking point 2>"],
  "recommendation": "<2-3 sentence recommendation>"
}

CONTRACT TEXT:
${contract}`;

    // Call Claude API
    const response = await fetch(ANTHROPIC_API_URL, {
      method: 'POST',
      headers: {
        'x-api-key': ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model: 'claude-opus-4-7',
        max_tokens: 4000,
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Claude API error:', errorData);
      return NextResponse.json(
        { error: `Claude API error: ${errorData.error?.message || 'Unknown error'}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    const responseText = data.content[0].text;

    // Parse JSON from response
    let analysis;
    try {
      // Extract JSON from response (Claude might include extra text)
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('No JSON found in response');
      }
      analysis = JSON.parse(jsonMatch[0]);
    } catch (parseError) {
      console.error('JSON parse error:', parseError, 'Response:', responseText);
      return NextResponse.json(
        { error: 'Failed to parse Claude response' },
        { status: 500 }
      );
    }

    // Return success response
    return NextResponse.json({
      status: 'completed',
      contractId: Date.now(),
      analysis: analysis,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
