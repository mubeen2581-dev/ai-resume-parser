import { useState, useEffect } from 'react';
import { User, Briefcase, Award, TrendingUp, Download, Share2 } from 'lucide-react';
import { analyzeSkillGap } from '../utils/skillsData';
import LoadingSpinner from './LoadingSpinner';

const ProfileSummary = ({ 
  candidateData, 
  finalSkills = [], 
  selectedRole = 'fullstack' 
}) => {
  const [recommendations, setRecommendations] = useState(null);
  const [loadingRecommendations, setLoadingRecommendations] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  useEffect(() => {
    if (finalSkills.length > 0) {
      const gapAnalysis = analyzeSkillGap(finalSkills, selectedRole);
      setAnalysis(gapAnalysis);
      
      // Generate AI recommendations
      if (gapAnalysis.missingRequired.length > 0) {
        generateRecommendations(finalSkills, gapAnalysis.missingRequired);
      }
    }
  }, [finalSkills, selectedRole]);

  const generateRecommendations = async (currentSkills, missingSkills) => {
    setLoadingRecommendations(true);
    try {
      const response = await fetch('/api/generate-recommendations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          currentSkills,
          missingSkills
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setRecommendations(result.data.recommendations);
      } else {
        console.error('Failed to generate recommendations:', result.error);
      }
    } catch (error) {
      console.error('Failed to generate recommendations:', error);
    } finally {
      setLoadingRecommendations(false);
    }
  };

  const handleDownloadProfile = () => {
    const profileData = {
      candidate: candidateData,
      skills: finalSkills,
      analysis: analysis,
      recommendations: recommendations,
      generatedAt: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(profileData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `${candidateData?.name?.replace(/\s+/g, '_') || 'candidate'}_profile.json`;
    link.click();
    
    URL.revokeObjectURL(url);
  };

  const handleShareProfile = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${candidateData?.name}'s Skill Profile`,
          text: `Check out my skill analysis: ${analysis?.matchPercentage}% match for ${analysis?.jobTitle}`,
          url: window.location.href
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback: copy to clipboard
      const shareText = `${candidateData?.name}'s Skill Profile\nMatch Score: ${analysis?.matchPercentage}% for ${analysis?.jobTitle}\nSkills: ${finalSkills.join(', ')}`;
      navigator.clipboard.writeText(shareText);
      alert('Profile summary copied to clipboard!');
    }
  };

  if (!candidateData || !analysis) {
    return (
      <div className="card">
        <div className="text-center py-8">
          <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Profile Summary
          </h3>
          <p className="text-gray-600">
            Complete the previous steps to see your profile summary
          </p>
        </div>
      </div>
    );
  }

  const getMatchLevel = (percentage) => {
    if (percentage >= 80) return { level: 'Excellent', color: 'text-success-600', bg: 'bg-success-100' };
    if (percentage >= 60) return { level: 'Good', color: 'text-warning-600', bg: 'bg-warning-100' };
    return { level: 'Developing', color: 'text-red-600', bg: 'bg-red-100' };
  };

  const matchLevel = getMatchLevel(analysis.matchPercentage);

  return (
    <div className="space-y-6">
      {/* Main Profile Card */}
      <div className="card">
        <div className="card-header">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center">
              <User className="h-5 w-5 mr-2 text-primary-600" />
              Profile Summary
            </h2>
            <div className="flex gap-2">
              <button
                onClick={handleShareProfile}
                className="btn-outline flex items-center"
              >
                <Share2 className="h-4 w-4 mr-1" />
                Share
              </button>
              <button
                onClick={handleDownloadProfile}
                className="btn-primary flex items-center"
              >
                <Download className="h-4 w-4 mr-1" />
                Download
              </button>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Candidate Info */}
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Candidate Information
              </h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <User className="h-4 w-4 text-gray-500 mr-2" />
                  <span className="font-medium">{candidateData.name}</span>
                </div>
                <div className="flex items-center">
                  <Briefcase className="h-4 w-4 text-gray-500 mr-2" />
                  <span>{candidateData.yearsOfExperience} years of experience</span>
                </div>
                <div className="flex items-center">
                  <Award className="h-4 w-4 text-gray-500 mr-2" />
                  <span>{finalSkills.length} technical skills</span>
                </div>
              </div>
            </div>

            {candidateData.summary && (
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Professional Summary</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {candidateData.summary}
                </p>
              </div>
            )}
          </div>

          {/* Match Analysis */}
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Role Compatibility
              </h3>
              <div className={`rounded-lg p-4 ${matchLevel.bg}`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">
                    {analysis.jobTitle}
                  </span>
                  <span className={`font-bold text-lg ${matchLevel.color}`}>
                    {analysis.matchPercentage}%
                  </span>
                </div>
                <div className="progress-bar mb-2">
                  <div
                    className={`progress-fill ${
                      analysis.matchPercentage >= 80 ? 'bg-success-500' :
                      analysis.matchPercentage >= 60 ? 'bg-warning-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${analysis.matchPercentage}%` }}
                  />
                </div>
                <p className={`text-sm font-medium ${matchLevel.color}`}>
                  {matchLevel.level} Match
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="bg-success-50 rounded-lg p-3">
                <div className="text-2xl font-bold text-success-600">
                  {analysis.matchedRequiredCount}
                </div>
                <div className="text-xs text-success-700">
                  Required Skills
                </div>
              </div>
              <div className="bg-blue-50 rounded-lg p-3">
                <div className="text-2xl font-bold text-blue-600">
                  {analysis.matchedPreferred.length}
                </div>
                <div className="text-xs text-blue-700">
                  Preferred Skills
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Overview */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Technical Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {finalSkills.map((skill, index) => (
              <span
                key={index}
                className={`skill-tag ${
                  analysis.matchedRequired.includes(skill)
                    ? 'skill-tag-matched'
                    : analysis.matchedPreferred.includes(skill)
                    ? 'skill-tag-preferred'
                    : 'bg-gray-100 text-gray-700 border border-gray-300'
                }`}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="card">
        <div className="card-header">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center">
            <TrendingUp className="h-5 w-5 mr-2 text-primary-600" />
            AI-Powered Recommendations
          </h2>
          <p className="text-gray-600 mt-1">
            Personalized suggestions to improve your profile
          </p>
        </div>

        {loadingRecommendations ? (
          <LoadingSpinner text="Generating personalized recommendations..." />
        ) : recommendations && recommendations.length > 0 ? (
          <div className="space-y-4">
            {recommendations.map((rec, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-900">{rec.title}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    rec.priority === 'High' ? 'bg-red-100 text-red-800' :
                    rec.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {rec.priority} Priority
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-2">{rec.description}</p>
                {rec.timeframe && (
                  <p className="text-xs text-gray-500">
                    ⏱️ Estimated time: {rec.timeframe}
                  </p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6">
            <p className="text-gray-600">
              {analysis.missingRequired.length === 0 
                ? "🎉 Great job! You have all the required skills for this role."
                : "Recommendations will appear here based on your skill gaps."
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileSummary;
