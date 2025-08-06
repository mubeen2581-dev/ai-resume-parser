import { useState, useCallback } from 'react';
import { Upload, FileText, AlertCircle, CheckCircle } from 'lucide-react';
import LoadingSpinner from './LoadingSpinner';

const ResumeUpload = ({ onParseComplete, onError }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [errors, setErrors] = useState([]);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelection(files[0]);
    }
  }, []);

  const handleFileInput = useCallback((e) => {
    const file = e.target.files[0];
    if (file) {
      handleFileSelection(file);
    }
  }, []);

  const validatePDFFile = (file) => {
    const errors = [];

    // Check file type
    if (file.type !== 'application/pdf') {
      errors.push('File must be a PDF');
    }

    // Check file size (max 10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB in bytes
    if (file.size > maxSize) {
      errors.push('File size must be less than 10MB');
    }

    // Check if file is empty
    if (file.size === 0) {
      errors.push('File cannot be empty');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';

    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleFileSelection = async (file) => {
    setErrors([]);

    // Validate file
    const validation = validatePDFFile(file);
    if (!validation.isValid) {
      setErrors(validation.errors);
      onError?.(validation.errors.join(', '));
      return;
    }

    setUploadedFile(file);
    setIsUploading(true);

    try {
      // Create FormData for file upload
      const formData = new FormData();
      formData.append('resume', file);

      // Upload and parse resume
      const response = await fetch('/api/parse-resume', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to parse resume');
      }

      if (result.success) {
        onParseComplete?.(result.data);
      } else {
        throw new Error(result.error || 'Parsing failed');
      }

    } catch (error) {
      console.error('Upload error:', error);
      setErrors([error.message]);
      onError?.(error.message);
      setUploadedFile(null);
    } finally {
      setIsUploading(false);
    }
  };

  const resetUpload = () => {
    setUploadedFile(null);
    setErrors([]);
    setIsUploading(false);
  };

  if (isUploading) {
    return (
      <div className="card">
        <div className="text-center py-8">
          <LoadingSpinner size="lg" text="Parsing your resume with AI..." />
          <p className="mt-4 text-sm text-gray-600">
            This may take a few moments while we analyze your resume
          </p>
        </div>
      </div>
    );
  }

  if (uploadedFile && !errors.length) {
    return (
      <div className="card">
        <div className="text-center py-6">
          <CheckCircle className="h-16 w-16 text-success-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Resume Uploaded Successfully!
          </h3>
          <p className="text-gray-600 mb-4">
            {uploadedFile.name} ({formatFileSize(uploadedFile.size)})
          </p>
          <button
            onClick={resetUpload}
            className="btn-outline"
          >
            Upload Different Resume
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="text-xl font-semibold text-gray-900 flex items-center">
          <Upload className="h-5 w-5 mr-2 text-primary-600" />
          Upload Your Resume
        </h2>
        <p className="text-gray-600 mt-1">
          Upload your PDF resume to get started with AI-powered skill analysis
        </p>
      </div>

      <div
        className={`upload-zone ${isDragOver ? 'upload-zone-active' : ''} ${
          errors.length > 0 ? 'upload-zone-error' : ''
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => document.getElementById('file-input').click()}
      >
        <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          Drop your resume here
        </h3>
        <p className="text-gray-600 mb-4">
          or <span className="text-primary-600 font-medium">browse files</span>
        </p>
        <p className="text-sm text-gray-500">
          Supports PDF files up to 10MB
        </p>
        
        <input
          id="file-input"
          type="file"
          accept=".pdf"
          onChange={handleFileInput}
          className="hidden"
        />
      </div>

      {errors.length > 0 && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-start">
            <AlertCircle className="h-5 w-5 text-red-500 mt-0.5 mr-2 flex-shrink-0" />
            <div>
              <h4 className="text-sm font-medium text-red-800 mb-1">
                Upload Error
              </h4>
              <ul className="text-sm text-red-700 space-y-1">
                {errors.map((error, index) => (
                  <li key={index}>• {error}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 text-center">
        <p className="text-xs text-gray-500">
          Your resume will be processed securely and analyzed using OpenAI's GPT-4
        </p>
      </div>
    </div>
  );
};

export default ResumeUpload;
