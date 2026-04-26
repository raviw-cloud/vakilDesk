# API Integration Guide

## Overview

VakilDesk provides a REST API endpoint for analyzing contracts under Indian law using Claude Opus 4.7.

---

## Authentication

Set your Anthropic API key in `.env.local`:

```env
ANTHROPIC_API_KEY=sk-ant-YOUR_KEY_HERE
```

Get your key from: https://console.anthropic.com

---

## API Endpoint

### POST /api/review

Analyzes a contract and returns structured risk assessment.

**URL:** `POST /api/review`

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "contract": "Full contract text here (required)"
}
```

---

## Request Examples

### cURL
```bash
curl -X POST http://localhost:3031/api/review \
  -H "Content-Type: application/json" \
  -d '{
    "contract": "SERVICE AGREEMENT\n\nBetween ABC Company and XYZ Corporation...\n\n1. SERVICES...\n2. COMPENSATION..."
  }'
```

### JavaScript/Fetch
```javascript
const response = await fetch('/api/review', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    contract: 'SERVICE AGREEMENT\n\n...'
  })
});

const data = await response.json();
console.log(data.analysis);
```

### Python/Requests
```python
import requests
import json

response = requests.post(
    'http://localhost:3031/api/review',
    headers={'Content-Type': 'application/json'},
    json={'contract': 'SERVICE AGREEMENT\n\n...'}
)

analysis = response.json()['analysis']
print(f"Risk Score: {analysis['riskScore']}/10")
```

---

## Response Format

**Status Code:** 200 (success), 400 (invalid input), 500 (server error)

**Success Response:**
```json
{
  "status": "completed",
  "contractId": 1234567890,
  "analysis": {
    "riskScore": 7,
    "summary": "This contract contains several high-risk clauses without proper liability caps or data protection measures.",
    "highRiskClauses": [
      {
        "clause": "Unlimited Liability",
        "risk": "Exposes you to unlimited damages without cap or limitation period",
        "exposure": "₹Unlimited"
      },
      {
        "clause": "Indefinite Term",
        "risk": "No termination clause means agreement continues indefinitely",
        "exposure": "₹Ongoing liability"
      }
    ],
    "missingProtections": [
      "No data protection clause (DPDP Act 2023 violation)",
      "No confidentiality obligations",
      "No indemnity clause",
      "No notice period for termination"
    ],
    "enforceabilityIssues": [
      "ICA Section 27: Non-compete clause too broad in scope",
      "Indefinite term may be unenforceable without termination provision"
    ],
    "negotiationPoints": [
      "Request liability cap of ₹1 Crore with 12-month limitation period",
      "Add 90-day termination notice requirement",
      "Insert DPDP Act compliant data protection clause",
      "Define confidentiality obligations and exceptions"
    ],
    "recommendation": "HIGH RISK. Do not sign without addressing liability caps and adding data protection clause. Negotiate for reasonable termination notice period."
  },
  "timestamp": "2026-04-26T12:34:56Z"
}
```

**Error Response:**
```json
{
  "error": "API key not configured"
}
```

---

## Response Fields Explained

### riskScore (number)
- **1-3**: Low risk (green) ✅
- **4-6**: Medium risk (yellow) ⚠️
- **7-10**: High risk (red) 🚨

### summary (string)
One-sentence overview of the primary risks.

### highRiskClauses (array)
Problematic clauses with specific risks and ₹ exposure.
- `clause`: Name of the clause
- `risk`: Why it's risky
- `exposure`: Estimated financial impact

### missingProtections (array)
Critical gaps that violate Indian law:
- DPDP Act 2023 requirements
- IT Act 2000 security
- ICA 1872 enforceability
- GST compliance
- BNS 2023 criminal liability

### enforceabilityIssues (array)
Specific legal violations:
- ICA Section 23: Void agreements
- ICA Section 27: Unreasonable restraint
- etc.

### negotiationPoints (array)
Specific counter-proposals ready to use:
- Liability caps
- Termination notice
- Confidentiality clauses
- etc.

### recommendation (string)
Executive summary of whether to sign or negotiate.

---

## Testing

### Test Contract (High Risk)
```
SERVICE AGREEMENT

Provider: ABC Legal Services Pvt Ltd, Mumbai
Client: XYZ Corporation, Delhi

1. SERVICES
Provider agrees to provide legal consulting services as requested by Client.

2. COMPENSATION
Client agrees to pay Provider ₹10,000 per month.

3. LIABILITY
Provider shall not be liable for any damages, including indirect, consequential, or punitive damages.

4. TERM
This Agreement shall continue indefinitely until terminated by either party.

5. TERMINATION
Either party may terminate this Agreement at any time without notice or cause.

6. CONFIDENTIALITY
Provider is not bound by any confidentiality obligations.

Signed: _________________
```

**Expected Output:**
- Risk Score: 8/10 (HIGH)
- Issues: Unlimited liability, no notice period, no confidentiality
- Missing: Data protection clause, liability cap, termination notice

---

## Troubleshooting

### Error: "API key not configured"
```
Solution:
1. Check .env.local exists
2. Verify ANTHROPIC_API_KEY=sk-ant-... is set
3. Restart dev server: npm run dev
```

### Error: "401 Unauthorized"
```
Solution:
1. API key is invalid or expired
2. Generate new key at https://console.anthropic.com
3. Update .env.local
```

### Error: "Rate limit exceeded"
```
Solution:
1. Claude API has rate limits
2. Wait a few minutes and retry
3. Implement exponential backoff in production
```

### Error: "Max token limit"
```
Solution:
1. Contract is too long (>100K tokens)
2. Summarize contract first
3. Split into multiple requests
```

### Timeout (>30 seconds)
```
Solution:
1. Contract might be very long
2. Check network connection
3. Try with shorter contract
```

---

## Rate Limits

Claude API rate limits (based on plan):
- Free: 3 requests/minute
- Paid: 10,000+ requests/day

Recommendation: Implement queue/rate limiting in production.

---

## Pricing

Claude Opus 4.7 costs:
- **Input:** $3 per 1M tokens
- **Output:** $15 per 1M tokens

**Per contract:**
- Input: ~2,000 tokens = $0.006
- Output: ~1,000 tokens = $0.015
- **Total: ~$0.03 per analysis** (less than 1 paise)

---

## Production Deployment (Vercel)

1. Push code to GitHub
2. Connect to Vercel
3. Add environment variable:
   - Name: `ANTHROPIC_API_KEY`
   - Value: Your API key
4. Deploy

URL will be: `https://your-project.vercel.app/api/review`

---

## Integration Examples

### Next.js Component
```typescript
const [analysis, setAnalysis] = useState(null);

const analyzeContract = async (contractText) => {
  const response = await fetch('/api/review', {
    method: 'POST',
    body: JSON.stringify({ contract: contractText })
  });
  const data = await response.json();
  setAnalysis(data.analysis);
};
```

### External API Call
```bash
curl -X POST https://your-app.vercel.app/api/review \
  -H "Content-Type: application/json" \
  -d '{"contract": "..."}'
```

---

## Support

- **Docs:** Check QUICK_START.md and README.md
- **Issues:** Debug by checking console logs
- **Contact:** support@vakildesk.com

---

## Version

- **API Version:** v1 (2026-04-26)
- **Claude Model:** opus-4-7
- **Max Tokens:** 4000 per request
