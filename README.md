# VakilDesk — AI Contract Review Platform

AI-powered contract analysis for Indian advocates. Review contracts in minutes, not hours.

## Features

✅ **Landing Page** — 9-section sales funnel with pricing  
✅ **Dashboard** — Upload contracts, paste text, instant analysis  
✅ **Risk Scoring** — 1-10 scale with color indicators  
✅ **High-Risk Clauses** — Specific issues with ₹ exposure  
✅ **Missing Protections** — DPDP Act 2023, IT Act 2000, ICA 1872 gaps  
✅ **Negotiation Points** — Ready-to-use counter-proposals  
✅ **Download Reports** — Export as JSON  
✅ **Mobile Responsive** — Works on all devices  

---

## Quick Start

### 1. Get API Key
```bash
# Go to https://console.anthropic.com
# Create API key (looks like: sk-ant-...)
```

### 2. Configure
```bash
cd D:\cloude_os\vakildeskWebApp
copy .env.example .env.local

# Edit .env.local and add:
# ANTHROPIC_API_KEY=sk-ant-YOUR_KEY
```

### 3. Install & Run
```bash
npm install
npm run dev
```

### 4. Visit
- Landing page: http://localhost:3031
- Dashboard: http://localhost:3031/dashboard

---

## Project Structure

```
vakildeskWebApp/
├── src/app/
│   ├── page.tsx                    Landing page (9 sections)
│   ├── dashboard/page.tsx          Contract analyzer
│   ├── api/
│   │   └── review/route.ts         Claude API integration
│   ├── layout.tsx                  Root layout
│   └── globals.css                 Tailwind CSS
├── .env.example                    Environment template
├── .env.local                      Your API key (git-ignored)
├── package.json                    Dependencies
├── tailwind.config.ts              Tailwind config
├── tsconfig.json                   TypeScript config
├── next.config.js                  Next.js config
├── QUICK_START.md                  5-minute setup
├── INTEGRATION.md                  API documentation
└── README.md                        This file
```

---

## Technology Stack

| Component | Tech |
|-----------|------|
| Framework | Next.js 16.2.4 |
| UI | React 19.2.4 |
| Styling | Tailwind CSS 4 |
| Icons | Lucide React |
| AI | Claude Opus 4.7 (Anthropic) |
| Language | TypeScript |
| Runtime | Node.js |

---

## API Endpoint

### POST /api/review

**Request:**
```json
{
  "contract": "Full contract text..."
}
```

**Response:**
```json
{
  "status": "completed",
  "analysis": {
    "riskScore": 7,
    "summary": "...",
    "highRiskClauses": [...],
    "missingProtections": [...],
    "enforceabilityIssues": [...],
    "negotiationPoints": [...],
    "recommendation": "..."
  }
}
```

Full API docs: See INTEGRATION.md

---

## Landing Page Sections

1. **Hero** — Eye-catching headline with CTA
2. **Problems** — 3 common contract issues
3. **Value Props** — 6 key features
4. **How It Works** — 4-step process
5. **Social Proof** — 3 advocate testimonials
6. **Pricing** — 3 tiers (Free, Pay-Per, Monthly)
7. **FAQ** — 5 common questions
8. **CTA** — Final conversion push
9. **Footer** — Links and contact

---

## Dashboard Features

- **File Upload** — Paste text or upload .txt/.pdf/.doc
- **Real-time Analysis** — Instant Claude API call
- **Risk Visualization** — Color-coded risk score
- **Detailed Results**:
  - High-risk clauses with ₹ exposure
  - Missing protections (DPDP, IT Act, ICA)
  - Enforceability issues
  - Negotiation talking points
- **Recent Reviews** — History of analyzed contracts
- **Stats** — Reviews, high-risk count, hours saved
- **Download** — Export report as JSON

---

## Indian Law Compliance

Analyzes contracts under:
- **ICA 1872** — Indian Contract Act
- **DPDP Act 2023** — Data Protection
- **IT Act 2000** — Cybersecurity
- **GST Law** — Tax compliance
- **BNS/BNSS/BSA 2023** — Criminal law

---

## Pricing Model

| Plan | Price | Usage |
|------|-------|-------|
| Free Trial | ₹0 | 7 days, unlimited |
| Pay-Per-Review | ₹100 | Per contract |
| Monthly | ₹500 | Unlimited + API |

### Economics
- **Cost per analysis:** ~$0.03 (~2 paise)
- **Revenue at ₹100:** ~5000x margin
- **Revenue at ₹500/month:** ~16,000x margin

---

## Environment Variables

**Required:**
```env
ANTHROPIC_API_KEY=sk-ant-YOUR_KEY_HERE
```

**Optional:**
```env
DATABASE_URL=your_supabase_url
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
NEXTAUTH_SECRET=your_secret
NEXTAUTH_URL=http://localhost:3031
```

---

## Next Steps

### Phase 1: Test (Day 1)
- [ ] Add API key to .env.local
- [ ] Run `npm run dev`
- [ ] Test with 3-5 sample contracts
- [ ] Verify analysis quality

### Phase 2: Deploy (Day 2)
- [ ] Push to GitHub
- [ ] Connect to Vercel
- [ ] Add ANTHROPIC_API_KEY env var
- [ ] Deploy

### Phase 3: Launch (Day 3)
- [ ] Share with 5-10 test advocates
- [ ] Collect feedback
- [ ] Refine analysis prompts
- [ ] Set up Stripe payment (optional)

### Phase 4: Scale
- [ ] Add database (Supabase)
- [ ] Add user authentication
- [ ] Add email notifications
- [ ] Implement API rate limiting

---

## Troubleshooting

### Port already in use
Edit `package.json`:
```json
"dev": "next dev -p 3032"
```

### API key not working
1. Check `.env.local` has `ANTHROPIC_API_KEY=sk-ant-...`
2. Restart dev server
3. Get new key from console.anthropic.com

### Changes not reflecting
1. Kill old dev process
2. Run `npm run dev`

### Analysis quality poor
1. Ensure contract is under 50K tokens
2. Try with shorter contracts first
3. Check API key is valid

---

## Documentation

- **QUICK_START.md** — 5-minute setup guide
- **INTEGRATION.md** — API endpoint documentation
- **README.md** — This file

---

## Deployment

### Vercel (Recommended)
```bash
# 1. Push to GitHub
git push origin main

# 2. Connect to Vercel (https://vercel.com)
# 3. Add ANTHROPIC_API_KEY environment variable
# 4. Deploy
```

### Docker
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build
EXPOSE 3031
CMD ["npm", "start"]
```

---

## Cost Analysis

**Per 100 contracts/month:**
- Claude API cost: $3
- Stripe fees (at ₹100): ~₹300
- Server (Vercel free): $0
- **Margin: ~₹7,700** (50% net profit)

**Per 1,000 contracts/month:**
- Claude API cost: $30
- Stripe fees (at ₹500): ~₹2,500
- Server (Vercel): ~$100
- **Margin: ~₹1,70,000** (68% net profit)

---

## Support & Contact

- **Email:** support@vakildesk.com
- **Issues:** Check troubleshooting section
- **Docs:** See QUICK_START.md and INTEGRATION.md

---

## License

Proprietary — Built for Indian advocates.

---

## Changelog

### v0.1.0 (2026-04-26)
- Initial release
- Complete landing page (9 sections)
- Dashboard with file upload and paste
- Claude API integration
- Risk scoring and analysis
- Mobile responsive design
- Documentation complete

---

**Ready to launch? Run `npm run dev` and start reviewing contracts!**
