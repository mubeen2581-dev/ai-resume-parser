import { useState, useEffect } from 'react';
import { Target, TrendingUp, AlertTriangle, CheckCircle, Users } from 'lucide-react';
import { analyzeSkillGap, jobRequirements } from '../utils/skillsData';

const SkillGapAnalysis = ({ candidateSkills = [], selectedRole = 'fullstack' }) => {
  const [analysis, setAnalysis] = useState(null);
  const [currentRole, setCurrentRole] = useState(selectedRole);

  useEffect(() => {
    if (candidateSkills.length > 0) {
      const gapAnalysis = analyzeSkillGap(candidateSkills, currentRole);
      setAnalysis(gapAnalysis);
    }
  }, [candidateSkills, currentRole]);

  if (!analysis) {
    return (
      <div className="card">
        <div className="text-center py-8">
          <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Skill Gap Analysis
          </h3>
          <p className="text-gray-600">
            Add your skills to see how you match against job requirements
          </p>
        </div>
      </div>
    );
  }

  const getMatchColor = (percentage) => {
    if (percentage >= 80) return 'text-success-600';
    if (percentage >= 60) return 'text-warning-600';
    return 'text-red-600';
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 80) return 'bg-success-500';
    if (percentage >= 60) return 'bg-warning-500';
    return 'bg-red-500';
  };

  return (
    <div className="card">
      <div className="card-header">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 flex items-center">
              <Target className="h-5 w-5 mr-2 text-primary-600" />
              Skill Gap Analysis
            </h2>
            <p className="text-gray-600 mt-1">
              See how your skills match against job requirements
            </p>
          </div>
          
          {/* Role Selector */}
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">Role:</label>
            <select
              value={currentRole}
              onChange={(e) => setCurrentRole(e.target.value)}
              className="input-field w-auto min-w-[140px]"
            >
              {Object.entries(jobRequirements).map(([key, job]) => (
                <option key={key} value={key}>
                  {job.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {/* Overall Match Score */}
        <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Overall Match Score
              </h3>
              <p className="text-gray-600">
                Based on required skills for {analysis.jobTitle}
              </p>
            </div>
            <div className="text-right">
              <div className={`text-3xl font-bold ${getMatchColor(analysis.matchPercentage)}`}>
                {analysis.matchPercentage}%
              </div>
              <div className="text-sm text-gray-600">
                {analysis.matchedRequiredCount} of {analysis.totalRequiredSkills} required
              </div>
            </div>
          </div>
          
          <div className="progress-bar">
            <div
              className={`progress-fill ${getProgressColor(analysis.matchPercentage)}`}
              style={{ width: `${analysis.matchPercentage}%` }}
            />
          </div>
        </div>

        {/* Matched Skills */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <CheckCircle className="h-5 w-5 mr-2 text-success-500" />
            Matched Skills ({analysis.matchedRequired.length + analysis.matchedPreferred.length})
          </h3>
          
          <div className="space-y-4">
            {analysis.matchedRequired.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">
                  Required Skills ✓
                </h4>
                <div className="flex flex-wrap gap-2">
                  {analysis.matchedRequired.map((skill, index) => (
                    <span key={index} className="skill-tag skill-tag-matched">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            
            {analysis.matchedPreferred.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">
                  Preferred Skills ✓
                </h4>
                <div className="flex flex-wrap gap-2">
                  {analysis.matchedPreferred.map((skill, index) => (
                    <span key={index} className="skill-tag skill-tag-preferred">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Missing Skills */}
        {(analysis.missingRequired.length > 0 || analysis.missingPreferred.length > 0) && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2 text-warning-500" />
              Skills to Develop ({analysis.missingRequired.length + analysis.missingPreferred.length})
            </h3>
            
            <div className="space-y-4">
              {analysis.missingRequired.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                    <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                    Missing Required Skills (High Priority)
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {analysis.missingRequired.map((skill, index) => (
                      <span key={index} className="skill-tag skill-tag-missing">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              {analysis.missingPreferred.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                    <span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
                    Missing Preferred Skills (Medium Priority)
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {analysis.missingPreferred.map((skill, index) => (
                      <span key={index} className="skill-tag bg-yellow-100 text-yellow-800 border border-yellow-200">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Recommendations */}
        <div className="bg-blue-50 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
            <TrendingUp className="h-5 w-5 mr-2 text-blue-600" />
            Quick Recommendations
          </h3>
          
          <div className="space-y-2 text-sm">
            {analysis.matchPercentage >= 80 && (
              <p className="text-success-700">
                🎉 Excellent match! You have most of the required skills for this role.
              </p>
            )}
            
            {analysis.matchPercentage >= 60 && analysis.matchPercentage < 80 && (
              <p className="text-warning-700">
                👍 Good foundation! Focus on developing the missing required skills.
              </p>
            )}
            
            {analysis.matchPercentage < 60 && (
              <p className="text-red-700">
                📚 Consider building more foundational skills before applying for this role.
              </p>
            )}
            
            {analysis.missingRequired.length > 0 && (
              <p className="text-gray-700">
                • Prioritize learning: <strong>{analysis.missingRequired.slice(0, 3).join(', ')}</strong>
              </p>
            )}
            
            {analysis.matchedPreferred.length > 0 && (
              <p className="text-gray-700">
                • Your preferred skills ({analysis.matchedPreferred.join(', ')}) give you an advantage!
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillGapAnalysis;
