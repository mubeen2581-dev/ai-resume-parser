import { useState } from 'react';
import Head from 'next/head';
import { ChevronRight, CheckCircle, FileText, Edit3, Target, User } from 'lucide-react';
import ResumeUpload from '../components/ResumeUpload';
import SkillsReview from '../components/SkillsReview';
import SkillGapAnalysis from '../components/SkillGapAnalysis';
import ProfileSummary from '../components/ProfileSummary';

export default function Home() {
  const [currentStep, setCurrentStep] = useState(1);
  const [candidateData, setCandidateData] = useState(null);
  const [finalSkills, setFinalSkills] = useState([]);
  const [selectedRole, setSelectedRole] = useState('fullstack');
  const [error, setError] = useState(null);

  const steps = [
    { id: 1, title: 'Upload Resume', icon: FileText, description: 'Upload your PDF resume' },
    { id: 2, title: 'Review Skills', icon: Edit3, description: 'Review and edit extracted skills' },
    { id: 3, title: 'Skill Analysis', icon: Target, description: 'Analyze skill gaps' },
    { id: 4, title: 'Profile Summary', icon: User, description: 'View complete profile' },
  ];

  const handleParseComplete = (data) => {
    setCandidateData(data);
    setFinalSkills(data.technicalSkills || []);
    setCurrentStep(2);
    setError(null);
  };

  const handleSkillsUpdate = (updatedSkills) => {
    setFinalSkills(updatedSkills);
  };

  const handleError = (errorMessage) => {
    setError(errorMessage);
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const goToStep = (stepId) => {
    if (stepId === 1 || (stepId === 2 && candidateData) || 
        (stepId === 3 && candidateData && finalSkills.length > 0) ||
        (stepId === 4 && candidateData && finalSkills.length > 0)) {
      setCurrentStep(stepId);
    }
  };

  return (
    <>
      <Head>
        <title>Resume Parsing & Skill Mapping | AI-Powered Career Analysis</title>
        <meta name="description" content="Upload your resume and get AI-powered skill analysis and career recommendations" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <h1 className="text-xl font-bold text-gradient">
                    Resume Parser
                  </h1>
                </div>
                <div className="hidden md:block ml-6">
                  <p className="text-sm text-gray-600">
                    AI-Powered Skill Mapping & Career Analysis
                  </p>
                </div>
              </div>
              <div className="text-sm text-gray-500">
                Powered by OpenAI GPT-3.5-turbo
              </div>
            </div>
          </div>
        </header>

        {/* Progress Steps */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <nav className="flex items-center justify-between">
              <div className="flex items-center space-x-4 overflow-x-auto">
                {steps.map((step, index) => {
                  const isCompleted = currentStep > step.id;
                  const isCurrent = currentStep === step.id;
                  const isAccessible = step.id === 1 || 
                    (step.id === 2 && candidateData) || 
                    (step.id === 3 && candidateData && finalSkills.length > 0) ||
                    (step.id === 4 && candidateData && finalSkills.length > 0);

                  return (
                    <div key={step.id} className="flex items-center">
                      <button
                        onClick={() => goToStep(step.id)}
                        disabled={!isAccessible}
                        className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                          isCurrent
                            ? 'bg-primary-100 text-primary-700 border border-primary-200'
                            : isCompleted
                            ? 'bg-success-100 text-success-700 hover:bg-success-200'
                            : isAccessible
                            ? 'text-gray-600 hover:bg-gray-100'
                            : 'text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        <div className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-medium ${
                          isCompleted
                            ? 'bg-success-500 text-white'
                            : isCurrent
                            ? 'bg-primary-500 text-white'
                            : 'bg-gray-300 text-gray-600'
                        }`}>
                          {isCompleted ? (
                            <CheckCircle className="w-4 h-4" />
                          ) : (
                            step.id
                          )}
                        </div>
                        <div className="hidden sm:block">
                          <div className="text-sm font-medium">{step.title}</div>
                          <div className="text-xs text-gray-500">{step.description}</div>
                        </div>
                      </button>
                      {index < steps.length - 1 && (
                        <ChevronRight className="w-4 h-4 text-gray-400 mx-2" />
                      )}
                    </div>
                  );
                })}
              </div>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Error Display */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center">
                <div className="text-red-600 text-sm">{error}</div>
                <button
                  onClick={() => setError(null)}
                  className="ml-auto text-red-600 hover:text-red-800"
                >
                  ×
                </button>
              </div>
            </div>
          )}

          {/* Step Content */}
          <div className="space-y-6">
            {currentStep === 1 && (
              <ResumeUpload
                onParseComplete={handleParseComplete}
                onError={handleError}
              />
            )}

            {currentStep === 2 && candidateData && (
              <div className="space-y-6">
                <SkillsReview
                  initialSkills={candidateData.technicalSkills || []}
                  onSkillsUpdate={handleSkillsUpdate}
                />
                <div className="flex justify-between">
                  <button onClick={prevStep} className="btn-secondary">
                    Previous
                  </button>
                  <button 
                    onClick={nextStep} 
                    className="btn-primary"
                    disabled={finalSkills.length === 0}
                  >
                    Continue to Analysis
                  </button>
                </div>
              </div>
            )}

            {currentStep === 3 && candidateData && (
              <div className="space-y-6">
                <SkillGapAnalysis
                  candidateSkills={finalSkills}
                  selectedRole={selectedRole}
                />
                <div className="flex justify-between">
                  <button onClick={prevStep} className="btn-secondary">
                    Previous
                  </button>
                  <button onClick={nextStep} className="btn-primary">
                    View Profile Summary
                  </button>
                </div>
              </div>
            )}

            {currentStep === 4 && candidateData && (
              <div className="space-y-6">
                <ProfileSummary
                  candidateData={candidateData}
                  finalSkills={finalSkills}
                  selectedRole={selectedRole}
                />
                <div className="flex justify-between">
                  <button onClick={prevStep} className="btn-secondary">
                    Previous
                  </button>
                  <button 
                    onClick={() => {
                      setCandidateData(null);
                      setFinalSkills([]);
                      setCurrentStep(1);
                      setError(null);
                    }}
                    className="btn-primary"
                  >
                    Start New Analysis
                  </button>
                </div>
              </div>
            )}
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="text-center text-sm text-gray-600">
              <p>
                Built with Next.js, OpenAI GPT-4, and Tailwind CSS
              </p>
              <p className="mt-1">
                Resume Parsing & Skill Mapping Tool © 2024
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
