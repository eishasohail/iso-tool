'use client';

import { useState, useEffect, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import SectionCard from '@/components/iso-form/SectionCard';
import isoData from '@/lib/iso27001_data.json';

export default function ISOFormHome() {
  const router = useRouter();
  const [formProgress, setFormProgress] = useState({});
  const [, startTransition] = useTransition(); // eslint-disable-line no-unused-vars

  // Load progress from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('isoFormData');
    if (saved) {
      try {
        startTransition(() => {
          setFormProgress(JSON.parse(saved));
        });
      } catch (error) {
        console.error('Error loading saved data:', error);
      }
    }
  }, []); // Empty dependency array is correct here

  // Calculate progress for each section
  const getSectionProgress = (section) => {
    const requirements = section.subsections[0]?.requirements || [];
    const total = requirements.length;
    const completed = requirements.filter(req => formProgress[req.id]?.status).length;
    return { completed, total, percentage: total > 0 ? (completed / total) * 100 : 0 };
  };

  // Calculate overall progress
  const overallProgress = (() => {
    const allRequirements = isoData.sections.flatMap(section => 
      section.subsections[0]?.requirements || []
    );
    const total = allRequirements.length;
    const completed = allRequirements.filter(req => formProgress[req.id]?.status).length;
    return { completed, total, percentage: total > 0 ? (completed / total) * 100 : 0 };
  })();

  const handleSectionClick = (sectionId) => {
    router.push(`/section/${sectionId}`);
  };

  const mainClauses = isoData.sections.filter(section => !section.id.startsWith('A.'));
  const annexControls = isoData.sections.filter(section => section.id.startsWith('A.'));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900">ISO 27001 Assessment</h1>
              <p className="text-gray-600 mt-2">
                Comprehensive compliance evaluation across all clauses and controls
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600 mb-1">Overall Progress</div>
              <div className="text-3xl font-bold text-blue-600">
                {Math.round(overallProgress.percentage)}%
              </div>
              <div className="text-sm text-gray-500">
                {overallProgress.completed} of {overallProgress.total} requirements
              </div>
            </div>
          </div>

          {/* Overall Progress Bar */}
          <div className="mt-6">
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div 
                className="bg-blue-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${overallProgress.percentage}%` }}
              ></div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Main Clauses Section */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-8 bg-blue-600 rounded"></div>
            <h2 className="text-2xl font-bold text-gray-900">Main Clauses (4-10)</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mainClauses.map((section) => (
              <SectionCard
                key={section.id}
                section={section}
                progress={getSectionProgress(section)}
                onClick={() => handleSectionClick(section.id)}
                isAnnex={false}
              />
            ))}
          </div>
        </div>

        {/* Annex A Section */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-8 bg-purple-600 rounded"></div>
            <h2 className="text-2xl font-bold text-gray-900">Annex A Controls</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {annexControls.map((section) => (
              <SectionCard
                key={section.id}
                section={section}
                progress={getSectionProgress(section)}
                onClick={() => handleSectionClick(section.id)}
                isAnnex={true}
              />
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        {overallProgress.completed > 0 && (
          <div className="mt-12 flex items-center justify-center gap-4">
            <button 
              onClick={() => router.push('/report')}
              className="px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 hover:shadow-lg transition-all flex items-center gap-2"
            >
              View Report
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
            {overallProgress.percentage === 100 && (
              <button className="px-8 py-4 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 hover:shadow-lg transition-all flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Assessment Complete!
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  );
}