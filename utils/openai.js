import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const parseResumeWithOpenAI = async (resumeText) => {
  try {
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
2. For "technicalSkills": Extract exactly 3 most prominent technical skills (programming languages, frameworks, tools)
3. For "yearsOfExperience": Calculate total years of professional experience (return as number)
4. For "rawSkills": Include all technical skills mentioned in the resume
5. For "summary": Create a 2-3 sentence professional summary

Return ONLY the JSON object, no additional text or formatting.
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are a professional resume parser that returns only valid JSON responses."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.3,
      max_tokens: 1000,
    });

    const response = completion.choices[0].message.content.trim();
    
    // Clean the response to ensure it's valid JSON
    let cleanedResponse = response;
    if (cleanedResponse.startsWith('```json')) {
      cleanedResponse = cleanedResponse.replace(/```json\n?/, '').replace(/\n?```$/, '');
    }
    if (cleanedResponse.startsWith('```')) {
      cleanedResponse = cleanedResponse.replace(/```\n?/, '').replace(/\n?```$/, '');
    }

    const parsedData = JSON.parse(cleanedResponse);
    
    // Validate the response structure
    if (!parsedData.name || !parsedData.technicalSkills || !parsedData.yearsOfExperience) {
      throw new Error('Invalid response structure from OpenAI');
    }

    return {
      success: true,
      data: parsedData
    };

  } catch (error) {
    console.error('OpenAI parsing error:', error);
    return {
      success: false,
      error: error.message || 'Failed to parse resume with OpenAI'
    };
  }
};

export const generateSkillRecommendations = async (currentSkills, missingSkills) => {
  try {
    const prompt = `
Based on the following skill analysis, provide 3-5 actionable recommendations for skill improvement:

Current Skills: ${currentSkills.join(', ')}
Missing Skills: ${missingSkills.join(', ')}

Provide recommendations in this JSON format:
{
  "recommendations": [
    {
      "title": "Recommendation title",
      "description": "Detailed description",
      "priority": "High|Medium|Low",
      "timeframe": "Estimated time to learn"
    }
  ]
}

Focus on practical, actionable advice for career growth.
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are a career advisor providing skill development recommendations."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.5,
      max_tokens: 800,
    });

    const response = completion.choices[0].message.content.trim();
    let cleanedResponse = response;
    
    if (cleanedResponse.startsWith('```json')) {
      cleanedResponse = cleanedResponse.replace(/```json\n?/, '').replace(/\n?```$/, '');
    }

    const recommendations = JSON.parse(cleanedResponse);
    return {
      success: true,
      data: recommendations
    };

  } catch (error) {
    console.error('Recommendation generation error:', error);
    return {
      success: false,
      error: 'Failed to generate recommendations'
    };
  }
};
