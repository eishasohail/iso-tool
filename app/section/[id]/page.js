'use client';

import { useState, useEffect, useTransition } from 'react';
import { useRouter, useParams } from 'next/navigation';
import StatusSelector from '@/components/iso-form/StatusSelector';
import CommentBox from '@/components/iso-form/CommentBox';
import RequirementSidebar from '@/components/iso-form/RequirementSidebar';
import AIInsightCard from '@/components/iso-form/AIInsightCard';
import NavigationButtons from '@/components/iso-form/NavigationButtons';
import isoData from '@/lib/iso27001_data.json';

export default function SectionPage() {
  const router = useRouter();
  const params = useParams();
  const sectionId = params.id;

  const [currentRequirementIndex, setCurrentRequirementIndex] = useState(0);
  const [formData, setFormData] = useState({});
  const [isAnimating, setIsAnimating] = useState(false);
  const [, startTransition] = useTransition(); // eslint-disable-line no-unused-vars

  // Find current section
  const currentSection = isoData.sections.find(s => s.id === sectionId);
  const allRequirements = currentSection?.subsections[0]?.requirements || [];
  const currentRequirement = allRequirements[currentRequirementIndex];
  const isAnnex = sectionId?.startsWith('A.');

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
  }, []); // Empty dependency array is correct - only load once on mount

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'ArrowRight' && currentRequirementIndex < allRequirements.length - 1 && !isAnimating) {
        setIsAnimating(true);
        setTimeout(() => {
          setCurrentRequirementIndex(prev => prev + 1);
          setIsAnimating(false);
        }, 300);
      } else if (e.key === 'ArrowLeft' && currentRequirementIndex > 0 && !isAnimating) {
        setIsAnimating(true);
        setTimeout(() => {
          setCurrentRequirementIndex(prev => prev - 1);
          setIsAnimating(false);
        }, 300);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentRequirementIndex, allRequirements.length, isAnimating]);

  // Early return AFTER all hooks
  if (!currentSection || !currentRequirement) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Section not found</h2>
          <button 
            onClick={() => router.push('/')}
            className="text-blue-600 hover:text-blue-700"
          >
            ← Back to sections
          </button>
        </div>
      </div>
    );
  }

  // Save data
  const saveData = (newData) => {
    localStorage.setItem('isoFormData', JSON.stringify(newData));
    setFormData(newData);
  };

  const handleStatusChange = (status) => {
    const newData = {
      ...formData,
      [currentRequirement.id]: {
        ...formData[currentRequirement.id],
        status,
        sectionId
      }
    };
    saveData(newData);
  };

  const handleCommentChange = (e) => {
    const newData = {
      ...formData,
      [currentRequirement.id]: {
        ...formData[currentRequirement.id],
        comment: e.target.value,
        sectionId
      }
    };
    saveData(newData);
  };

  const goToNext = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setTimeout(() => {
      if (currentRequirementIndex < allRequirements.length - 1) {
        setCurrentRequirementIndex(prev => prev + 1);
      } else {
        // Last requirement - go back to main page
        router.push('/');
      }
      setIsAnimating(false);
    }, 300);
  };

  const goToPrevious = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setTimeout(() => {
      if (currentRequirementIndex > 0) {
        setCurrentRequirementIndex(prev => prev - 1);
      }
      setIsAnimating(false);
    }, 300);
  };

  const goToRequirement = (index) => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentRequirementIndex(index);
      setIsAnimating(false);
    }, 300);
  };

  const completedCount = allRequirements.filter(req => formData[req.id]?.status).length;
  const progress = (completedCount / allRequirements.length) * 100;

  const isFirst = currentRequirementIndex === 0;
  const isLast = currentRequirementIndex === allRequirements.length - 1;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Sections
            </button>
            
            <div className="text-center flex-1 mx-8">
              <div className={`inline-block px-4 py-2 rounded-full text-white font-semibold ${isAnnex ? 'bg-purple-600' : 'bg-blue-600'}`}>
                Section {sectionId}: {currentSection.title}
              </div>
              <div className="text-sm text-gray-600 mt-1">
                Requirement {currentRequirementIndex + 1} of {allRequirements.length}
              </div>
            </div>

            <div className="text-right min-w-[100px]">
              <div className="text-2xl font-bold text-blue-600">
                {Math.round(progress)}%
              </div>
              <div className="text-xs text-gray-500">
                {completedCount}/{allRequirements.length}
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-500 ${isAnnex ? 'bg-purple-600' : 'bg-blue-600'}`}
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="col-span-1">
            <RequirementSidebar
              requirements={allRequirements}
              currentIndex={currentRequirementIndex}
              formData={formData}
              onRequirementClick={goToRequirement}
              isAnnex={isAnnex}
            />
          </div>

          {/* Main Content */}
          <div className="col-span-3">
            <div 
              className={`bg-white rounded-xl shadow-lg transition-all duration-300 ${
                isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
              }`}
            >
              {/* Card Header */}
              <div className={`p-6 border-b-4 ${isAnnex ? 'bg-purple-50 border-purple-200' : 'bg-blue-50 border-blue-200'}`}>
                <div className="flex items-start justify-between mb-4">
                  <div className={`flex items-center justify-center w-16 h-16 rounded-xl text-white text-2xl font-bold shadow-lg ${isAnnex ? 'bg-purple-600' : 'bg-blue-600'}`}>
                    {currentRequirementIndex + 1}
                  </div>
                  <div className="text-right">
                    {formData[currentRequirement.id]?.status && (
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        Completed
                      </div>
                    )}
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 leading-relaxed">
                  {currentRequirement.text}
                </h2>
              </div>

              {/* Card Body */}
              <div className="p-8 space-y-8">
                <StatusSelector
                  value={formData[currentRequirement.id]?.status}
                  onChange={handleStatusChange}
                  requirementId={currentRequirement.id}
                />

                <CommentBox
                  value={formData[currentRequirement.id]?.comment}
                  onChange={handleCommentChange}
                  requirementId={currentRequirement.id}
                />
              </div>

              {/* Navigation */}
              <NavigationButtons
                onPrevious={goToPrevious}
                onNext={goToNext}
                isFirst={isFirst}
                isLast={isLast}
                isAnnex={isAnnex}
              />
            </div>

            {/* AI Insight Card */}
            {isLast && (
              <div className="mt-6">
                <AIInsightCard
                  sectionId={sectionId}
                  completedCount={completedCount}
                  totalCount={allRequirements.length}
                />
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}