import { parseResumeWithOpenAI } from '../../utils/openai';
import { extractTextFromPDF } from '../../utils/pdfParser';
import formidable from 'formidable';
import fs from 'fs';
import path from 'path';

// Disable default body parser to handle file uploads
export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Check if OpenAI API key is configured
  if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here') {
    return res.status(500).json({
      error: 'OpenAI API key not configured',
      details: 'Please set your OPENAI_API_KEY in .env.local file'
    });
  }

  // Mock mode for testing (remove this after OpenAI is working)
  const MOCK_MODE = process.env.MOCK_MODE === 'true';

  if (MOCK_MODE) {
    // Return mock data for testing
    return res.status(200).json({
      success: true,
      data: {
        name: "John Doe",
        technicalSkills: ["JavaScript", "React", "Node.js"],
        yearsOfExperience: 5,
        rawSkills: ["JavaScript", "React", "Node.js", "Python", "SQL", "Git"],
        summary: "Experienced full-stack developer with 5 years of experience in web development.",
        extractedText: "Mock resume text for testing purposes...",
        pdfInfo: {
          pages: 1,
          fileSize: 1024,
          fileName: "test-resume.pdf"
        }
      }
    });
  }

  try {
    // Parse the multipart form data
    const form = formidable({
      maxFileSize: 10 * 1024 * 1024, // 10MB limit
      keepExtensions: true,
    });

    const [fields, files] = await form.parse(req);
    const file = files.resume?.[0];

    if (!file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    // Validate file type
    if (file.mimetype !== 'application/pdf') {
      return res.status(400).json({ error: 'Only PDF files are allowed' });
    }

    // Read the PDF file
    const pdfBuffer = fs.readFileSync(file.filepath);
    
    // Extract text from PDF
    const extractionResult = await extractTextFromPDF(pdfBuffer);
    
    if (!extractionResult.success) {
      return res.status(400).json({ 
        error: 'Failed to extract text from PDF',
        details: extractionResult.error 
      });
    }

    // Clean up temporary file
    fs.unlinkSync(file.filepath);

    // Parse resume with OpenAI
    const parseResult = await parseResumeWithOpenAI(extractionResult.text);
    
    if (!parseResult.success) {
      return res.status(500).json({ 
        error: 'Failed to parse resume',
        details: parseResult.error 
      });
    }

    // Return successful result
    return res.status(200).json({
      success: true,
      data: {
        ...parseResult.data,
        extractedText: extractionResult.text.substring(0, 500) + '...', // First 500 chars for debugging
        pdfInfo: {
          pages: extractionResult.pages,
          fileSize: file.size,
          fileName: file.originalFilename
        }
      }
    });

  } catch (error) {
    console.error('Resume parsing error:', error);
    
    // Clean up any temporary files in case of error
    try {
      if (req.file?.filepath) {
        fs.unlinkSync(req.file.filepath);
      }
    } catch (cleanupError) {
      console.error('Cleanup error:', cleanupError);
    }

    return res.status(500).json({ 
      error: 'Internal server error',
      details: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
    });
  }
}
