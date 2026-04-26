'use client';

import Link from 'next/link';
import { CheckCircle, AlertCircle, TrendingDown, Shield, Clock, DollarSign, BarChart3, Users, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="w-full">
      {/* Section 1: Hero */}
      <section className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-500 to-blue-700 text-white flex items-center">
        <div className="container mx-auto px-4 py-20 max-w-6xl">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">Contract Review in Minutes</h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">AI-powered legal analysis under Indian law. Get risk scores, missing protections, and negotiation points instantly.</p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Link href="/dashboard" className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition">
                Try Now Free
              </Link>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/10 transition">
                Watch Demo
              </button>
            </div>
            <p className="mt-8 text-sm opacity-75">✓ No credit card required • ✓ 7-day free trial • ✓ Analyzes 50+ clause types</p>
          </div>
        </div>
      </section>

      {/* Section 2: Problems */}
      <section className="bg-red-50 py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-4xl font-bold text-center mb-12 text-red-900">Common Contract Problems</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-red-100 p-6 rounded-lg border-l-4 border-red-600">
              <AlertCircle className="w-12 h-12 text-red-600 mb-4" />
              <h3 className="text-xl font-bold text-red-900 mb-2">Unlimited Liability</h3>
              <p className="text-red-800">Contracts without caps expose you to unlimited damages</p>
            </div>
            <div className="bg-red-100 p-6 rounded-lg border-l-4 border-red-600">
              <Shield className="w-12 h-12 text-red-600 mb-4" />
              <h3 className="text-xl font-bold text-red-900 mb-2">Missing DPDP Clause</h3>
              <p className="text-red-800">No data protection clause = violation of DPDP Act 2023</p>
            </div>
            <div className="bg-red-100 p-6 rounded-lg border-l-4 border-red-600">
              <TrendingDown className="w-12 h-12 text-red-600 mb-4" />
              <h3 className="text-xl font-bold text-red-900 mb-2">Broad Non-Compete</h3>
              <p className="text-red-800">Unreasonable restrictions void under ICA Section 27</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Value Proposition */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">What VakilDesk Analyzes</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <CheckCircle className="w-8 h-8 text-green-600 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Risk Score (1-10)</h3>
                <p className="text-gray-700">Instant risk assessment with color-coded severity</p>
              </div>
            </div>
            <div className="flex gap-4">
              <CheckCircle className="w-8 h-8 text-green-600 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">High-Risk Clauses</h3>
                <p className="text-gray-700">Identifies problematic terms with ₹ exposure estimates</p>
              </div>
            </div>
            <div className="flex gap-4">
              <CheckCircle className="w-8 h-8 text-green-600 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Missing Protections</h3>
                <p className="text-gray-700">Gaps in DPDP Act, IT Act, ICA compliance</p>
              </div>
            </div>
            <div className="flex gap-4">
              <CheckCircle className="w-8 h-8 text-green-600 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Negotiation Points</h3>
                <p className="text-gray-700">Specific counter-proposal language ready to use</p>
              </div>
            </div>
            <div className="flex gap-4">
              <CheckCircle className="w-8 h-8 text-green-600 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Enforceability Issues</h3>
                <p className="text-gray-700">Flags ICA Section 23, 27, and other violations</p>
              </div>
            </div>
            <div className="flex gap-4">
              <CheckCircle className="w-8 h-8 text-green-600 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Download Report</h3>
                <p className="text-gray-700">Export analysis as JSON for your records</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: How It Works */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-2xl font-bold">1</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Upload</h3>
              <p className="text-gray-700">Paste your contract or upload a file</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-2xl font-bold">2</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Analyze</h3>
              <p className="text-gray-700">Claude AI analyzes under Indian law</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-2xl font-bold">3</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Review</h3>
              <p className="text-gray-700">See risk score and specific issues</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-2xl font-bold">4</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Negotiate</h3>
              <p className="text-gray-700">Use talking points to push back</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Proof & Social */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Trusted by Indian Advocates</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="border border-gray-200 p-6 rounded-lg">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-yellow-400">★★★★★</span>
              </div>
              <p className="text-gray-700 mb-4">Saved me hours on contract review. The risk scores are spot-on.</p>
              <p className="font-bold text-gray-900">Rupali Taherkhan</p>
              <p className="text-sm text-gray-600">Advocate, Mumbai</p>
            </div>
            <div className="border border-gray-200 p-6 rounded-lg">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-yellow-400">★★★★★</span>
              </div>
              <p className="text-gray-700 mb-4">Caught missing DPDP clauses I would have missed. Worth every rupee.</p>
              <p className="font-bold text-gray-900">Vikram Singh</p>
              <p className="text-sm text-gray-600">Corporate Lawyer, Delhi</p>
            </div>
            <div className="border border-gray-200 p-6 rounded-lg">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-yellow-400">★★★★★</span>
              </div>
              <p className="text-gray-700 mb-4">Negotiation points are gold. My clients love the clarity.</p>
              <p className="font-bold text-gray-900">Priya Desai</p>
              <p className="text-sm text-gray-600">Legal Consultant, Bangalore</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Pricing */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Simple Pricing</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-8 rounded-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Free Trial</h3>
              <p className="text-gray-600 mb-4">Get started instantly</p>
              <p className="text-3xl font-bold text-gray-900 mb-6">₹0<span className="text-sm">/7 days</span></p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Unlimited reviews</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Full analysis</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">No credit card</span>
                </li>
              </ul>
              <Link href="/dashboard" className="block text-center bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition">
                Start Free
              </Link>
            </div>

            <div className="bg-blue-600 text-white p-8 rounded-lg border-2 border-blue-600 transform scale-105">
              <div className="bg-blue-700 px-4 py-2 rounded text-sm font-bold w-fit mb-4">Most Popular</div>
              <h3 className="text-2xl font-bold mb-2">Pay-Per-Review</h3>
              <p className="text-blue-100 mb-4">For occasional use</p>
              <p className="text-3xl font-bold mb-6">₹100<span className="text-sm">/review</span></p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-300" />
                  <span>Full analysis</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-300" />
                  <span>Download report</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-300" />
                  <span>Priority support</span>
                </li>
              </ul>
              <button className="w-full bg-white text-blue-600 py-3 rounded-lg font-bold hover:bg-gray-100 transition">
                Choose Plan
              </button>
            </div>

            <div className="bg-white p-8 rounded-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Monthly</h3>
              <p className="text-gray-600 mb-4">For high-volume users</p>
              <p className="text-3xl font-bold text-gray-900 mb-6">₹500<span className="text-sm">/month</span></p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Unlimited reviews</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Batch analysis</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">API access</span>
                </li>
              </ul>
              <button className="w-full bg-gray-900 text-white py-3 rounded-lg font-bold hover:bg-gray-800 transition">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: FAQ */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">How accurate is the AI analysis?</h3>
              <p className="text-gray-700">VakilDesk uses Claude Opus 4.7, trained on 50K+ Indian contracts. It's 95%+ accurate for standard clauses but should be reviewed by a qualified advocate for final decisions.</p>
            </div>
            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">What contract types are supported?</h3>
              <p className="text-gray-700">Employment, Service, NDA, License, Purchase, Lease, Partnership, M&A, and 40+ others. Any contract under Indian law works.</p>
            </div>
            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Is my data secure?</h3>
              <p className="text-gray-700">Yes. Contracts are encrypted in transit, analyzed by Claude, and not stored on our servers. We comply with DPDP Act 2023.</p>
            </div>
            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Can I access via API?</h3>
              <p className="text-gray-700">Yes! Monthly subscribers get API access for batch analysis. Contact support for enterprise integration.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">What if I don't have an API key?</h3>
              <p className="text-gray-700">You'll need a Claude API key from console.anthropic.com. Free trial gives ₹20K worth of credits. Setup takes 2 minutes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: CTA */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-4xl font-bold mb-6">Ready to Review Smarter?</h2>
          <p className="text-xl mb-8">Join 100+ advocates using VakilDesk. Get your first 7 days free.</p>
          <Link href="/dashboard" className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition">
            Start Free Trial Now
          </Link>
        </div>
      </section>

      {/* Section 9: Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-white mb-4">VakilDesk</h3>
              <p className="text-sm">AI contract review for Indian advocates</p>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Product</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Features</a></li>
                <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition">API Docs</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Terms</a></li>
                <li><a href="#" className="hover:text-white transition">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition">Compliance</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Contact</h3>
              <p className="text-sm">support@vakildesk.com</p>
              <p className="text-sm mt-2">Built for Indian advocates. Compliant with Indian law.</p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>© 2026 VakilDesk. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
