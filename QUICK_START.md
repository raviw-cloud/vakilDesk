# Quick Start — VakilDesk

## What's Included

✅ **Landing Page** — 9-section sales funnel with pricing and FAQ  
✅ **Dashboard** — Contract upload, paste text, real-time analysis  
✅ **Claude API Integration** — Risk scoring under Indian law  
✅ **Responsive Design** — Works on mobile, tablet, desktop  

---

## 5-Minute Setup

### Step 1: Get API Key (1 min)
```
1. Go to https://console.anthropic.com
2. Sign in or create account
3. Click "API Keys"
4. Create new key
5. Copy the key (looks like: sk-ant-...)
```

### Step 2: Configure (1 min)
```bash
cd D:\cloude_os\vakildeskWebApp
copy .env.example .env.local

# Edit .env.local and add your key:
ANTHROPIC_API_KEY=sk-ant-YOUR_KEY_HERE
```

### Step 3: Install & Run (3 min)
```bash
npm install
npm run dev
```

The server will start on **http://localhost:3031**

### Step 4: Test
1. Visit http://localhost:3031 (landing page)
2. Click "Try Now Free"
3. Visit http://localhost:3031/dashboard
4. Paste this sample contract:

```
EMPLOYMENT AGREEMENT

Between: ABC Company and Rajesh Kumar

1. COMPENSATION
Employee receives ₹5 Lakh per annum.

2. LIABILITY
Company is not liable for any damages whatsoever.

3. TERM
Agreement continues indefinitely with no termination clause.

4. CONFIDENTIALITY
Employee may disclose company information freely.

Signed: _________
```

**Expected result:** Risk Score 8/10 with issues highlighted

---

## Project Structure

```
vakildeskWebApp/
├── src/app/
│   ├── page.tsx                    ← Landing page (9 sections)
│   ├── dashboard/page.tsx          ← Contract analyzer
│   ├── api/review/route.ts         ← Claude API integration
│   ├── layout.tsx                  ← Root layout
│   └── globals.css                 ← Tailwind CSS
├── .env.example                    ← Environment template
├── .env.local                      ← Your API key (git-ignored)
├── package.json                    ← Dependencies
├── tailwind.config.ts              ← Tailwind configuration
├── tsconfig.json                   ← TypeScript config
└── next.config.js                  ← Next.js config
```

---

## Features

| Feature | Status |
|---------|--------|
| Landing page with 9 sections | ✅ Done |
| Pricing tiers (Free, Pay-Per, Monthly) | ✅ Done |
| Dashboard with file upload/paste | ✅ Done |
| Claude API integration | ✅ Done |
| Risk scoring (1-10) | ✅ Done |
| High-risk clause detection | ✅ Done |
| Missing protections (DPDP, IT Act, ICA) | ✅ Done |
| Negotiation talking points | ✅ Done |
| Download report (JSON) | ✅ Done |
| Recent reviews list | ✅ Done |
| Stats dashboard | ✅ Done |
| Mobile responsive | ✅ Done |

---

## API Response Format

**Request:**
```json
{
  "contract": "Full contract text here..."
}
```

**Response:**
```json
{
  "status": "completed",
  "contractId": 1234567890,
  "analysis": {
    "riskScore": 7,
    "summary": "This contract contains several high-risk clauses...",
    "highRiskClauses": [
      {
        "clause": "Unlimited Liability",
        "risk": "Exposes you to unlimited damages",
        "exposure": "₹Unlimited"
      }
    ],
    "missingProtections": [
      "No data protection clause (DPDP Act 2023 violation)",
      "No confidentiality clause"
    ],
    "enforceabilityIssues": [
      "ICA Section 27: Non-compete clause too broad"
    ],
    "negotiationPoints": [
      "Request liability cap of ₹1 Cr",
      "Add 30-day termination notice requirement"
    ],
    "recommendation": "HIGH RISK. Key issues to address before signing..."
  },
  "timestamp": "2026-04-26T12:34:56Z"
}
```

---

## Troubleshooting

### Error: "API key not configured"
→ Check `.env.local` exists and has `ANTHROPIC_API_KEY`  
→ Restart dev server: `npm run dev`

### Error: "401 Unauthorized"
→ API key is wrong or expired  
→ Generate new key at https://console.anthropic.com

### Port 3031 already in use
→ Change port in `package.json` dev script:
```json
"dev": "next dev -p 3032"
```

### Changes not reflecting
→ Kill the old dev process  
→ Restart: `npm run dev`

---

## Next Steps

1. **Deploy to Vercel**
   - Push to GitHub
   - Connect to Vercel
   - Add `ANTHROPIC_API_KEY` env var
   - Deploy

2. **Add Payment** (optional)
   - Integrate Stripe for pay-per-review
   - Set up subscription tiers

3. **Add Database** (optional)
   - Connect Supabase for storing reviews
   - Add user authentication

4. **Share with Users**
   - Send dashboard link to advocates
   - Collect feedback
   - Iterate on analysis quality

---

## Pricing

**Per contract analysis:**
- Input tokens: ~2,000
- Output tokens: ~1,000
- Cost: ~$0.03 (~1 paise)

**Margins at scale:**
- Charge ₹100 per review
- Cost $0.03 = ~2 paise
- Margin: ~5000x

---

## What Claude Analyzes

**Indian Law Frameworks:**
- ICA 1872 (Indian Contract Act)
- DPDP Act 2023 (Data Protection)
- IT Act 2000 (Cybersecurity)
- GST Law (Tax)
- BNS/BNSS/BSA 2023 (Criminal)

**For Each Contract:**
- Risk Score (1-10)
- High-Risk Clauses (with ₹ exposure)
- Missing Protections
- Enforceability Issues
- Negotiation Talking Points

---

## Questions?

- Check INTEGRATION.md for API docs
- Check README.md for project overview
- Contact: support@vakildesk.com

**Ready to launch? Run `npm run dev` and start accepting contracts!**
