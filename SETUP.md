# Setup Guide - Resume Parsing & Skill Mapping

This guide will help you set up and run the Resume Parsing & Skill Mapping application locally and deploy it to production.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 18 or higher)
- **npm** or **yarn** package manager
- **OpenAI API Key** (paid account required)
- **Git** (for version control)

## 🚀 Local Development Setup

### Step 1: Clone the Repository

```bash
git clone <your-repository-url>
cd resume-parsing-skill-mapping
```

### Step 2: Install Dependencies

```bash
npm install
# or
yarn install
```

### Step 3: Environment Configuration

1. Copy the example environment file:
```bash
cp .env.example .env.local
```

2. Edit `.env.local` and add your OpenAI API key:
```env
OPENAI_API_KEY=sk-your_actual_openai_api_key_here
NEXT_PUBLIC_APP_NAME=Resume Parsing & Skill Mapping
NEXT_PUBLIC_APP_VERSION=1.0.0
NODE_ENV=development
```

### Step 4: Run Development Server

```bash
npm run dev
# or
yarn dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

## 🔑 Getting OpenAI API Key

1. Visit [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in to your account
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key and add it to your `.env.local` file

**Note**: You need a paid OpenAI account to use GPT-4. The application requires GPT-4 for optimal resume parsing accuracy.

## 🧪 Testing the Application

### Manual Testing Steps

1. **Upload Test**: 
   - Prepare a sample PDF resume
   - Test the upload functionality
   - Verify PDF parsing works correctly

2. **Skills Review**:
   - Check if extracted skills are accurate
   - Test adding/removing skills
   - Verify auto-suggestions work

3. **Gap Analysis**:
   - Switch between different job roles
   - Verify skill matching percentages
   - Check visual indicators

4. **Profile Summary**:
   - Verify all data displays correctly
   - Test download functionality
   - Check AI recommendations

### Sample Test Resume

Create a simple PDF resume with:
- Clear name at the top
- Technical skills section
- Work experience with dates
- Education section

## 🚀 Production Deployment

### Vercel Deployment (Recommended)

1. **Prepare Repository**:
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Deploy to Vercel**:
   - Visit [Vercel](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables in Vercel dashboard:
     - `OPENAI_API_KEY`: Your OpenAI API key
   - Deploy

3. **Configure Domain** (Optional):
   - Add custom domain in Vercel settings
   - Update DNS records as instructed

### Alternative Deployment Options

#### Netlify
```bash
npm run build
npm run export
# Upload the 'out' folder to Netlify
```

#### Docker Deployment
```dockerfile
# Create Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🔧 Configuration Options

### Customizing Job Requirements

Edit `utils/skillsData.js` to modify job requirements:

```javascript
export const jobRequirements = {
  yourCustomRole: {
    title: "Your Custom Role",
    requiredSkills: ["Skill1", "Skill2", "Skill3"],
    preferredSkills: ["Skill4", "Skill5"]
  }
};
```

### Adjusting File Upload Limits

Modify `next.config.js`:

```javascript
const nextConfig = {
  api: {
    bodyParser: {
      sizeLimit: '20mb', // Increase from 10mb
    },
  },
}
```

### Customizing OpenAI Settings

Edit `utils/openai.js`:

```javascript
const completion = await openai.chat.completions.create({
  model: "gpt-4", // or "gpt-3.5-turbo" for lower cost
  temperature: 0.3, // Adjust creativity level
  max_tokens: 1000, // Adjust response length
});
```

## 🐛 Troubleshooting

### Common Issues

1. **"Invalid API Key" Error**
   - Verify your OpenAI API key is correct
   - Ensure you have sufficient credits
   - Check if the key has proper permissions

2. **PDF Upload Fails**
   - Ensure PDF contains selectable text (not scanned images)
   - Check file size is under 10MB
   - Verify PDF is not password protected

3. **Build Errors**
   - Clear node_modules and reinstall: `rm -rf node_modules && npm install`
   - Check Node.js version compatibility
   - Verify all environment variables are set

4. **API Timeout Errors**
   - Increase timeout in `vercel.json`
   - Optimize PDF size before upload
   - Check OpenAI API status

### Debug Mode

Enable detailed logging:

```env
NODE_ENV=development
```

Check browser console and server logs for detailed error information.

## 📊 Performance Optimization

### Frontend Optimization
- Images are optimized with Next.js Image component
- CSS is minimized with Tailwind CSS purging
- JavaScript is code-split automatically

### API Optimization
- OpenAI requests are optimized for token usage
- PDF processing is done server-side
- Error handling prevents unnecessary API calls

### Monitoring
- Add analytics with Vercel Analytics
- Monitor API usage in OpenAI dashboard
- Set up error tracking with Sentry (optional)

## 🔒 Security Considerations

### API Key Security
- Never commit API keys to version control
- Use environment variables for all secrets
- Rotate API keys regularly

### File Upload Security
- File type validation is enforced
- File size limits prevent abuse
- Temporary files are cleaned up

### Data Privacy
- Resume data is processed temporarily
- No persistent storage of sensitive data
- Consider adding data retention policies

## 📈 Scaling Considerations

### For High Traffic
- Implement rate limiting
- Add caching for common requests
- Consider using a CDN for static assets

### For Enterprise Use
- Add user authentication
- Implement database storage
- Add audit logging
- Consider multi-tenant architecture

## 🆘 Support

If you encounter issues:

1. Check this setup guide
2. Review the main README.md
3. Check GitHub issues
4. Create a new issue with:
   - Error messages
   - Steps to reproduce
   - Environment details

---

**Happy coding! 🚀**
