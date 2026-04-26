'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { Upload, Loader, Download, AlertCircle, CheckCircle, AlertTriangle } from 'lucide-react';

interface Analysis {
  riskScore: number;
  summary: string;
  highRiskClauses: Array<{
    clause: string;
    risk: string;
    exposure: string;
  }>;
  missingProtections: string[];
  enforceabilityIssues: string[];
  negotiationPoints: string[];
  recommendation: string;
}

interface ReviewResult {
  id: string;
  fileName: string;
  status: 'completed' | 'failed';
  timestamp: string;
  riskScore?: number;
}

export default function Dashboard() {
  const [contractText, setContractText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [fileName, setFileName] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [recentReviews, setRecentReviews] = useState<ReviewResult[]>([]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      setContractText(text);
    };
    reader.readAsText(file);
  };

  const analyzeContract = async () => {
    if (!contractText.trim()) {
      setError('Please enter or upload a contract');
      return;
    }

    setLoading(true);
    setError('');
    setAnalysis(null);

    try {
      const response = await fetch('/api/review', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ contract: contractText }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      const data = await response.json();
      setAnalysis(data.analysis);

      const newReview: ReviewResult = {
        id: Date.now().toString(),
        fileName: fileName || 'Pasted Contract',
        status: 'completed',
        timestamp: new Date().toLocaleString(),
        riskScore: data.analysis.riskScore,
      };
      setRecentReviews([newReview, ...recentReviews.slice(0, 4)]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to analyze contract');
    } finally {
      setLoading(false);
    }
  };

  const downloadReport = () => {
    if (!analysis) return;
    const json = JSON.stringify(analysis, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `contract-analysis-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getRiskColor = (score: number) => {
    if (score <= 3) return 'bg-green-100 text-green-800 border-green-300';
    if (score <= 6) return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    return 'bg-red-100 text-red-800 border-red-300';
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800">
      {/* Header */}
      <header className="bg-slate-800/50 backdrop-blur border-b border-slate-700">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between max-w-6xl">
          <Link href="/" className="text-white text-2xl font-bold">
            VakilDesk
          </Link>
          <nav className="flex gap-4">
            <Link href="/" className="text-gray-300 hover:text-white transition">
              Home
            </Link>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              Sign Out
            </button>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Analysis Panel */}
          <div className="lg:col-span-2">
            <div className="bg-slate-700 rounded-lg p-8 border border-slate-600">
              <h1 className="text-3xl font-bold text-white mb-6">Contract Analyzer</h1>

              {/* Input Options */}
              <div className="mb-6">
                <label className="block text-white font-bold mb-3">Upload or Paste Contract</label>
                <div className="flex gap-3 mb-4">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    <Upload className="w-5 h-5" />
                    Upload File
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".txt,.pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <span className="text-gray-400 self-center">Or paste below</span>
                </div>
                {fileName && <p className="text-sm text-gray-300 mb-3">File: {fileName}</p>}
              </div>

              {/* Contract Input */}
              <textarea
                value={contractText}
                onChange={(e) => setContractText(e.target.value)}
                placeholder="Paste your contract here... (minimum 50 characters)"
                className="w-full h-64 bg-slate-600 text-white placeholder-gray-400 p-4 rounded-lg border border-slate-500 focus:border-blue-500 focus:outline-none resize-none mb-4"
              />

              {/* Error Message */}
              {error && (
                <div className="bg-red-500/20 border border-red-500 text-red-200 p-3 rounded-lg mb-4">
                  {error}
                </div>
              )}

              {/* Analyze Button */}
              <button
                onClick={analyzeContract}
                disabled={loading || !contractText.trim()}
                className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader className="w-5 h-5 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  'Analyze Contract'
                )}
              </button>
            </div>

            {/* Analysis Results */}
            {analysis && (
              <div className="mt-8 space-y-6">
                {/* Risk Score */}
                <div className={`rounded-lg p-6 border-2 ${getRiskColor(analysis.riskScore)}`}>
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-2xl font-bold">Risk Score</h2>
                    <div className="text-4xl font-bold">{analysis.riskScore}/10</div>
                  </div>
                  <p className="text-sm opacity-90">{analysis.summary}</p>
                </div>

                {/* Recommendation */}
                <div className="bg-blue-500/20 border border-blue-500 rounded-lg p-6">
                  <p className="text-blue-200">{analysis.recommendation}</p>
                </div>

                {/* High-Risk Clauses */}
                {analysis.highRiskClauses.length > 0 && (
                  <div className="bg-slate-700 rounded-lg p-6 border border-slate-600">
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-red-400" />
                      High-Risk Clauses
                    </h3>
                    <div className="space-y-3">
                      {analysis.highRiskClauses.map((clause, idx) => (
                        <div key={idx} className="bg-red-500/20 border border-red-500/50 rounded p-3">
                          <p className="font-bold text-white">{clause.clause}</p>
                          <p className="text-gray-300 text-sm mt-1">{clause.risk}</p>
                          <p className="text-red-300 text-sm mt-1">Exposure: {clause.exposure}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Missing Protections */}
                {analysis.missingProtections.length > 0 && (
                  <div className="bg-slate-700 rounded-lg p-6 border border-slate-600">
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-yellow-400" />
                      Missing Protections
                    </h3>
                    <ul className="space-y-2">
                      {analysis.missingProtections.map((protection, idx) => (
                        <li key={idx} className="text-yellow-200 flex items-start gap-2">
                          <span className="text-yellow-400 mt-1">•</span>
                          <span>{protection}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Enforceability Issues */}
                {analysis.enforceabilityIssues.length > 0 && (
                  <div className="bg-slate-700 rounded-lg p-6 border border-slate-600">
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-orange-400" />
                      Enforceability Issues
                    </h3>
                    <ul className="space-y-2">
                      {analysis.enforceabilityIssues.map((issue, idx) => (
                        <li key={idx} className="text-orange-200 flex items-start gap-2">
                          <span className="text-orange-400 mt-1">•</span>
                          <span>{issue}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Negotiation Points */}
                {analysis.negotiationPoints.length > 0 && (
                  <div className="bg-slate-700 rounded-lg p-6 border border-slate-600">
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      Negotiation Talking Points
                    </h3>
                    <ul className="space-y-2">
                      {analysis.negotiationPoints.map((point, idx) => (
                        <li key={idx} className="text-green-200 flex items-start gap-2">
                          <span className="text-green-400 mt-1">✓</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Download Button */}
                <button
                  onClick={downloadReport}
                  className="w-full bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 transition flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Download Report (JSON)
                </button>
              </div>
            )}
          </div>

          {/* Sidebar Stats */}
          <div className="space-y-6">
            {/* Stats Card */}
            <div className="bg-slate-700 rounded-lg p-6 border border-slate-600">
              <h3 className="text-white font-bold mb-4">Your Stats</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-gray-400 text-sm">Reviews This Month</p>
                  <p className="text-3xl font-bold text-white">{recentReviews.length}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">High-Risk Contracts</p>
                  <p className="text-3xl font-bold text-red-400">
                    {recentReviews.filter((r) => r.riskScore && r.riskScore > 6).length}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Time Saved (hours)</p>
                  <p className="text-3xl font-bold text-green-400">
                    {Math.round(recentReviews.length * 0.5)}
                  </p>
                </div>
              </div>
            </div>

            {/* Recent Reviews */}
            {recentReviews.length > 0 && (
              <div className="bg-slate-700 rounded-lg p-6 border border-slate-600">
                <h3 className="text-white font-bold mb-4">Recent Reviews</h3>
                <div className="space-y-3">
                  {recentReviews.map((review) => (
                    <div key={review.id} className="bg-slate-600 p-3 rounded border border-slate-500">
                      <p className="text-white text-sm font-bold truncate">{review.fileName}</p>
                      <div className="flex items-center justify-between mt-2">
                        <p className="text-gray-400 text-xs">{review.timestamp}</p>
                        {review.riskScore && (
                          <span
                            className={`text-xs font-bold px-2 py-1 rounded ${
                              review.riskScore <= 3
                                ? 'bg-green-500/30 text-green-300'
                                : review.riskScore <= 6
                                ? 'bg-yellow-500/30 text-yellow-300'
                                : 'bg-red-500/30 text-red-300'
                            }`}
                          >
                            {review.riskScore}/10
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Help Card */}
            <div className="bg-blue-500/20 border border-blue-500 rounded-lg p-6">
              <h3 className="text-white font-bold mb-2">Need Help?</h3>
              <p className="text-blue-200 text-sm mb-4">
                Paste your contract or upload a file. VakilDesk will analyze it under Indian law.
              </p>
              <a href="#" className="text-blue-300 text-sm font-bold hover:text-blue-200">
                View Sample Contract →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
