# Resume Parsing & Skill Mapping

A modern, AI-powered candidate onboarding module that allows job seekers to upload their resume, extract key insights using OpenAI GPT-4, and visualize their skill readiness against job requirements.

![Resume Parser Demo](https://via.placeholder.com/800x400/3B82F6/FFFFFF?text=Resume+Parser+Demo)

## 🚀 Features

### ✅ Core Requirements Implemented

1. **Resume Upload & Parsing**
   - PDF upload with drag-and-drop support
   - Real-time file validation (type, size, content)
   - OpenAI GPT-4 integration for intelligent parsing
   - Extracts: Name, Top 3 Technical Skills, Years of Experience

2. **Skills Review & Input**
   - Interactive skill editing interface
   - Auto-suggest functionality with 100+ common technical skills
   - Add/remove skills with real-time validation
   - Smart skill recommendations

3. **Skill Gap Analysis**
   - Compare against mock job requirements (Frontend/Backend/Full Stack)
   - Visual skill matching with percentage scores
   - Categorized missing skills (Required vs Preferred)
   - Dynamic role switching

4. **Profile Summary & Recommendations**
   - Complete candidate profile display
   - AI-generated improvement recommendations
   - Downloadable profile data (JSON)
   - Social sharing capabilities

### 🎯 Additional Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Progressive UI**: Step-by-step guided experience with progress tracking
- **Error Handling**: Comprehensive error handling and user feedback
- **Loading States**: Smooth loading indicators and transitions
- **Accessibility**: WCAG compliant with keyboard navigation support

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, Tailwind CSS
- **AI Integration**: OpenAI GPT-4 API
- **PDF Processing**: pdf-parse library
- **File Upload**: Formidable (multipart form handling)
- **Icons**: Lucide React
- **Styling**: Custom CSS with Tailwind utilities
- **Deployment**: Vercel-ready configuration

## 📋 Prerequisites

- Node.js 18+ and npm/yarn
- OpenAI API key (paid access required)
- Modern web browser with JavaScript enabled

## 🚀 Quick Start

### 1. Clone and Install

```bash
git clone <repository-url>
cd resume-parsing-skill-mapping
npm install
```

### 2. Environment Setup

Create a `.env.local` file in the root directory:

```env
OPENAI_API_KEY=your_openai_api_key_here
NEXT_PUBLIC_APP_NAME=Resume Parsing & Skill Mapping
NEXT_PUBLIC_APP_VERSION=1.0.0
NODE_ENV=development
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production

```bash
npm run build
npm start
```

## 🤖 OpenAI Integration Details

### How We Use OpenAI GPT-4

The application leverages OpenAI's GPT-4 model for intelligent resume parsing through a carefully crafted prompt system:

#### Sample Prompt Structure

```javascript
const prompt = `
You are an expert resume parser. Analyze the following resume text and extract the requested information in a structured JSON format.

Resume Text:
${resumeText}

Please extract and return ONLY a valid JSON object with the following structure:
{
  "name": "Full name of the candidate",
  "technicalSkills": ["skill1", "skill2", "skill3"],
  "yearsOfExperience": number,
  "rawSkills": ["all technical skills found"],
  "summary": "Brief professional summary"
}

Rules:
1. For "name": Extract the full name, typically found at the top of the resume
2. For "technicalSkills": Extract exactly 3 most prominent technical skills
3. For "yearsOfExperience": Calculate total years of professional experience
4. For "rawSkills": Include all technical skills mentioned in the resume
5. For "summary": Create a 2-3 sentence professional summary

Return ONLY the JSON object, no additional text or formatting.
`;
```

#### API Configuration

- **Model**: GPT-4 (for highest accuracy)
- **Temperature**: 0.3 (balanced creativity/consistency)
- **Max Tokens**: 1000 (sufficient for structured output)
- **System Role**: Professional resume parser

#### Token Management

- **Input Optimization**: Resume text is cleaned and normalized before sending
- **Output Validation**: JSON responses are validated and sanitized
- **Error Handling**: Graceful fallbacks for API failures or invalid responses
- **Cost Efficiency**: Optimized prompts to minimize token usage while maintaining accuracy

## 🏗️ Architecture & Design Decisions

### Component Structure

```
components/
├── ResumeUpload.js      # File upload and PDF processing
├── SkillsReview.js      # Interactive skill editing
├── SkillGapAnalysis.js  # Skill matching visualization
├── ProfileSummary.js    # Final profile display
└── LoadingSpinner.js    # Reusable loading component

utils/
├── openai.js           # OpenAI API integration
├── skillsData.js       # Job requirements and skill data
└── pdfParser.js        # PDF text extraction utilities

pages/
├── index.js            # Main application page
├── _app.js             # Global app configuration
└── api/
    └── parse-resume.js # Resume parsing API endpoint
```

### Key Design Decisions

1. **Server-Side API Processing**: Resume parsing happens server-side to protect API keys and handle file uploads securely

2. **Progressive Enhancement**: Each step builds upon the previous, with clear validation and error handling

3. **Modular Components**: Highly reusable components with clear prop interfaces

4. **Responsive Design**: Mobile-first approach with Tailwind CSS utilities

5. **Performance Optimization**: 
   - Lazy loading of components
   - Optimized bundle size
   - Efficient re-renders with React hooks

### Edge Cases Handled

- **Invalid PDF Files**: Comprehensive file validation before processing
- **Empty/Corrupted PDFs**: Graceful error handling with user feedback
- **API Failures**: Fallback mechanisms and retry logic
- **Large Files**: File size limits and progress indicators
- **Network Issues**: Timeout handling and offline detection
- **Invalid JSON Responses**: Response sanitization and validation
- **Missing Skills**: Default skill suggestions and manual input options

## 🔧 Configuration Options

### Job Requirements Customization

Edit `utils/skillsData.js` to modify job requirements:

```javascript
export const jobRequirements = {
  frontend: {
    title: "Frontend Developer",
    requiredSkills: ["React", "JavaScript", "TypeScript", ...],
    preferredSkills: ["GraphQL", "Jest", "Webpack", ...]
  },
  // Add more roles...
};
```

### Skill Suggestions

Customize the auto-suggest skill database in `utils/skillsData.js`:

```javascript
export const commonSkills = [
  "JavaScript", "TypeScript", "Python", "React", ...
];
```

## 🚀 Deployment

### Vercel Deployment (Recommended)

1. Push code to GitHub repository
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically on push

### Manual Deployment

```bash
npm run build
npm run export  # For static export if needed
```

## 🔮 Future Extensions

### Immediate Enhancements
- **Multiple File Formats**: Support for DOCX, TXT files
- **Batch Processing**: Upload multiple resumes simultaneously
- **Advanced Analytics**: Detailed skill trend analysis
- **Integration APIs**: Connect with ATS systems

### Advanced Features
- **Machine Learning**: Custom skill extraction models
- **Real-time Collaboration**: Team-based candidate evaluation
- **Advanced Reporting**: PDF report generation
- **Database Integration**: Persistent candidate storage
- **Authentication**: User accounts and saved profiles

### Enterprise Features
- **Multi-tenant Architecture**: Organization-based access
- **Custom Branding**: White-label solutions
- **Advanced Security**: SOC2 compliance, data encryption
- **API Access**: RESTful API for third-party integrations

## 🐛 Troubleshooting

### Common Issues

1. **OpenAI API Errors**
   ```
   Error: Invalid API key
   Solution: Verify OPENAI_API_KEY in .env.local
   ```

2. **PDF Parsing Failures**
   ```
   Error: Failed to extract text from PDF
   Solution: Ensure PDF contains selectable text (not scanned images)
   ```

3. **File Upload Issues**
   ```
   Error: File too large
   Solution: Reduce file size or increase limit in next.config.js
   ```

### Debug Mode

Enable detailed logging by setting:
```env
NODE_ENV=development
```

## 📄 License

MIT License - see LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For questions or issues:
- Create an issue in the GitHub repository
- Check the troubleshooting section above
- Review the OpenAI API documentation

---

**Built with ❤️ using Next.js, OpenAI GPT-4, and modern web technologies.**
