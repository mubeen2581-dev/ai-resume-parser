import { useState, useEffect, useRef } from 'react';
import { Edit3, Plus, X, Check } from 'lucide-react';
import { getSkillSuggestions } from '../utils/skillsData';

const SkillsReview = ({ initialSkills = [], onSkillsUpdate }) => {
  const [skills, setSkills] = useState(initialSkills);
  const [isEditing, setIsEditing] = useState(false);
  const [newSkill, setNewSkill] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    setSkills(initialSkills);
  }, [initialSkills]);

  useEffect(() => {
    if (newSkill.length >= 2) {
      const skillSuggestions = getSkillSuggestions(newSkill, 8);
      setSuggestions(skillSuggestions);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [newSkill]);

  const handleAddSkill = (skillToAdd = newSkill) => {
    const trimmedSkill = skillToAdd.trim();
    if (trimmedSkill && !skills.some(skill => 
      skill.toLowerCase() === trimmedSkill.toLowerCase()
    )) {
      const updatedSkills = [...skills, trimmedSkill];
      setSkills(updatedSkills);
      onSkillsUpdate?.(updatedSkills);
      setNewSkill('');
      setShowSuggestions(false);
    }
  };

  const handleRemoveSkill = (indexToRemove) => {
    const updatedSkills = skills.filter((_, index) => index !== indexToRemove);
    setSkills(updatedSkills);
    onSkillsUpdate?.(updatedSkills);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddSkill();
    } else if (e.key === 'Escape') {
      setNewSkill('');
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    handleAddSkill(suggestion);
    inputRef.current?.focus();
  };

  const startEditing = () => {
    setIsEditing(true);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const stopEditing = () => {
    setIsEditing(false);
    setNewSkill('');
    setShowSuggestions(false);
  };

  return (
    <div className="card">
      <div className="card-header">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 flex items-center">
              <Edit3 className="h-5 w-5 mr-2 text-primary-600" />
              Review & Edit Skills
            </h2>
            <p className="text-gray-600 mt-1">
              Review the extracted skills and add any missing ones
            </p>
          </div>
          {!isEditing && (
            <button
              onClick={startEditing}
              className="btn-outline flex items-center"
            >
              <Plus className="h-4 w-4 mr-1" />
              Add Skills
            </button>
          )}
        </div>
      </div>

      <div className="space-y-4">
        {/* Current Skills */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-3">
            Current Skills ({skills.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="skill-tag bg-primary-100 text-primary-800 border border-primary-200 group"
              >
                <span>{skill}</span>
                {isEditing && (
                  <button
                    onClick={() => handleRemoveSkill(index)}
                    className="ml-2 text-primary-600 hover:text-red-600 transition-colors"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>
            ))}
            {skills.length === 0 && (
              <p className="text-gray-500 italic">No skills added yet</p>
            )}
          </div>
        </div>

        {/* Add New Skill */}
        {isEditing && (
          <div className="relative">
            <h3 className="text-sm font-medium text-gray-700 mb-3">
              Add New Skill
            </h3>
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type a skill (e.g., React, Python, AWS)..."
                  className="input-field"
                />
                
                {/* Suggestions Dropdown */}
                {showSuggestions && suggestions.length > 0 && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                    {suggestions.map((suggestion, index) => (
                      <button
                        key={index}
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="w-full text-left px-3 py-2 hover:bg-gray-50 focus:bg-gray-50 focus:outline-none first:rounded-t-lg last:rounded-b-lg"
                      >
                        <span className="text-gray-900">{suggestion}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              
              <button
                onClick={() => handleAddSkill()}
                disabled={!newSkill.trim()}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            
            <div className="flex gap-2 mt-3">
              <button
                onClick={stopEditing}
                className="btn-primary flex items-center"
              >
                <Check className="h-4 w-4 mr-1" />
                Done Editing
              </button>
              <button
                onClick={stopEditing}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Quick Add Suggestions */}
        {!isEditing && skills.length > 0 && (
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-3">
              Commonly Added Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {getSkillSuggestions('', 6)
                .filter(suggestion => !skills.some(skill => 
                  skill.toLowerCase() === suggestion.toLowerCase()
                ))
                .slice(0, 4)
                .map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      const updatedSkills = [...skills, suggestion];
                      setSkills(updatedSkills);
                      onSkillsUpdate?.(updatedSkills);
                    }}
                    className="skill-tag bg-gray-100 text-gray-700 border border-gray-300 hover:bg-gray-200 transition-colors cursor-pointer"
                  >
                    <Plus className="h-3 w-3 mr-1" />
                    {suggestion}
                  </button>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SkillsReview;
