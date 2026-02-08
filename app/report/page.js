'use client';

import { useState, useEffect, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import isoData from '@/lib/iso27001_data.json';

export default function ReportPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({});
  const [, startTransition] = useTransition(); // eslint-disable-line no-unused-vars

  // Load saved data
  useEffect(() => {
    const saved = localStorage.getItem('isoFormData');
    if (saved) {
      try {
        startTransition(() => {
          setFormData(JSON.parse(saved));
        });
      } catch (error) {
        console.error('Error loading saved data:', error);
      }
    }
  }, []);

  // Calculate statistics
  const allRequirements = isoData.sections.flatMap(section => 
    section.subsections[0]?.requirements || []
  );

  const stats = {
    total: allRequirements.length,
    compliant: 0,
    nonCompliant: 0,
    partial: 0,
    na: 0,
    notAssessed: 0
  };

  allRequirements.forEach(req => {
    const status = formData[req.id]?.status;
    if (status === 'compliant') stats.compliant++;
    else if (status === 'non-compliant') stats.nonCompliant++;
    else if (status === 'partial') stats.partial++;
    else if (status === 'na') stats.na++;
    else stats.notAssessed++;
  });

  const assessed = stats.total - stats.notAssessed;
  const overallProgress = (assessed / stats.total) * 100;
  const complianceRate = assessed > 0 ? ((stats.compliant + stats.partial * 0.5) / assessed) * 100 : 0;

  // Section statistics
  const sectionStats = isoData.sections.map(section => {
    const requirements = section.subsections[0]?.requirements || [];
    const total = requirements.length;
    const completed = requirements.filter(req => formData[req.id]?.status).length;
    const compliant = requirements.filter(req => formData[req.id]?.status === 'compliant').length;
    const nonCompliant = requirements.filter(req => formData[req.id]?.status === 'non-compliant').length;
    const partial = requirements.filter(req => formData[req.id]?.status === 'partial').length;
    
    const completionRate = total > 0 ? (completed / total) * 100 : 0;
    const complianceRate = completed > 0 ? ((compliant + partial * 0.5) / completed) * 100 : 0;
    
    return {
      ...section,
      total,
      completed,
      compliant,
      nonCompliant,
      partial,
      completionRate,
      complianceRate
    };
  });

  // Get action items (non-compliant and partial)
  const actionItems = allRequirements.filter(req => {
    const status = formData[req.id]?.status;
    return status === 'non-compliant' || status === 'partial';
  }).map(req => ({
    ...req,
    status: formData[req.id]?.status,
    comment: formData[req.id]?.comment,
    sectionId: formData[req.id]?.sectionId
  }));

  const handleExportPDF = () => {
    // Placeholder for PDF export
    alert('PDF export will be implemented with backend integration');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">ISO 27001 Compliance Report</h1>
              <p className="text-gray-600 mt-1">
                Generated on {new Date().toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
            <button
              onClick={() => router.push('/')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Assessment
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Overall Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Assessment Progress */}
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-600">
            <div className="text-sm text-gray-600 mb-1">Assessment Progress</div>
            <div className="text-3xl font-bold text-gray-900">{Math.round(overallProgress)}%</div>
            <div className="text-sm text-gray-500 mt-1">{assessed} of {stats.total} requirements</div>
          </div>

          {/* Compliance Rate */}
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-600">
            <div className="text-sm text-gray-600 mb-1">Compliance Rate</div>
            <div className="text-3xl font-bold text-gray-900">{Math.round(complianceRate)}%</div>
            <div className="text-sm text-gray-500 mt-1">Of assessed requirements</div>
          </div>

          {/* Compliant */}
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-emerald-600">
            <div className="text-sm text-gray-600 mb-1">Compliant</div>
            <div className="text-3xl font-bold text-emerald-600">{stats.compliant}</div>
            <div className="text-sm text-gray-500 mt-1">Fully compliant</div>
          </div>

          {/* Non-Compliant */}
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-red-600">
            <div className="text-sm text-gray-600 mb-1">Non-Compliant</div>
            <div className="text-3xl font-bold text-red-600">{stats.nonCompliant}</div>
            <div className="text-sm text-gray-500 mt-1">Require action</div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Compliance Distribution */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Compliance Distribution</h2>
            <div className="space-y-4">
              {/* Compliant */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-sm font-medium text-gray-700">Compliant</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-900">{stats.compliant}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${assessed > 0 ? (stats.compliant / assessed) * 100 : 0}%` }}
                  ></div>
                </div>
              </div>

              {/* Partially Compliant */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <span className="text-sm font-medium text-gray-700">Partially Compliant</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-900">{stats.partial}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-yellow-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${assessed > 0 ? (stats.partial / assessed) * 100 : 0}%` }}
                  ></div>
                </div>
              </div>

              {/* Non-Compliant */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span className="text-sm font-medium text-gray-700">Non-Compliant</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-900">{stats.nonCompliant}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-red-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${assessed > 0 ? (stats.nonCompliant / assessed) * 100 : 0}%` }}
                  ></div>
                </div>
              </div>

              {/* N/A */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                    <span className="text-sm font-medium text-gray-700">Not Applicable</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-900">{stats.na}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gray-400 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${assessed > 0 ? (stats.na / assessed) * 100 : 0}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Circular Progress */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Overall Status</h2>
            <div className="flex items-center justify-center h-64">
              <div className="relative">
                {/* Circular Progress SVG */}
                <svg className="transform -rotate-90 w-48 h-48">
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="transparent"
                    className="text-gray-200"
                  />
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="transparent"
                    strokeDasharray={552}
                    strokeDashoffset={552 - (552 * complianceRate) / 100}
                    className={`transition-all duration-1000 ${
                      complianceRate >= 80 ? 'text-green-500' :
                      complianceRate >= 50 ? 'text-yellow-500' : 'text-red-500'
                    }`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-4xl font-bold text-gray-900">{Math.round(complianceRate)}%</div>
                  <div className="text-sm text-gray-600 mt-1">Compliance</div>
                </div>
              </div>
            </div>
            <div className="text-center mt-4">
              <p className="text-sm text-gray-600">
                {complianceRate >= 80 ? '✓ Strong compliance posture' :
                 complianceRate >= 50 ? '⚠ Moderate compliance level' :
                 '✗ Significant gaps identified'}
              </p>
            </div>
          </div>
        </div>

        {/* Section Breakdown */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Section-by-Section Analysis</h2>
          <div className="space-y-3">
            {sectionStats.map((section, idx) => (
              <div
                key={section.id}
                className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-300 transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold ${
                      section.id.startsWith('A.') ? 'bg-purple-600' : 'bg-blue-600'
                    }`}>
                      {section.id}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{section.title}</h3>
                      <p className="text-sm text-gray-600">
                        {section.completed}/{section.total} assessed
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-900">
                      {Math.round(section.complianceRate)}%
                    </div>
                    <div className="text-xs text-gray-500">compliance</div>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 ${
                        section.complianceRate >= 80 ? 'bg-green-500' :
                        section.complianceRate >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${section.complianceRate}%` }}
                    ></div>
                  </div>
                  <div className="flex items-center justify-between mt-2 text-xs text-gray-600">
                    <span>✓ {section.compliant} Compliant</span>
                    <span>⚠ {section.partial} Partial</span>
                    <span>✗ {section.nonCompliant} Non-Compliant</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Items */}
        {actionItems.length > 0 && (
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Action Items Required ({actionItems.length})
            </h2>
            <div className="space-y-4">
              {actionItems.map((item, idx) => (
                <div
                  key={item.id}
                  className={`p-4 rounded-lg border-l-4 ${
                    item.status === 'non-compliant' 
                      ? 'bg-red-50 border-red-500' 
                      : 'bg-yellow-50 border-yellow-500'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm ${
                      item.status === 'non-compliant' ? 'bg-red-600' : 'bg-yellow-600'
                    }`}>
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold text-gray-600">
                          Section {item.sectionId} • {item.id}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          item.status === 'non-compliant'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {item.status === 'non-compliant' ? 'Non-Compliant' : 'Partially Compliant'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-800 font-medium mb-2">{item.text}</p>
                      {item.comment && (
                        <p className="text-sm text-gray-600 italic">&ldquo;{item.comment}&rdquo;</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Export Actions */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Export & Share</h3>
              <p className="text-sm text-gray-600 mt-1">
                Download or print your compliance report
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handlePrint}
                className="px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-gray-400 hover:shadow-md transition-all flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                Print Report
              </button>
              <button
                onClick={handleExportPDF}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 hover:shadow-lg transition-all flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Export PDF
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}