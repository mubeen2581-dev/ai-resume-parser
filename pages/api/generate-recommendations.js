import { generateSkillRecommendations } from '../../utils/openai';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { currentSkills, missingSkills } = req.body;

    if (!currentSkills || !missingSkills) {
      return res.status(400).json({ 
        error: 'Missing required fields: currentSkills and missingSkills' 
      });
    }

    if (!Array.isArray(currentSkills) || !Array.isArray(missingSkills)) {
      return res.status(400).json({ 
        error: 'currentSkills and missingSkills must be arrays' 
      });
    }

    const result = await generateSkillRecommendations(currentSkills, missingSkills);

    if (result.success) {
      return res.status(200).json(result);
    } else {
      return res.status(500).json({ 
        error: 'Failed to generate recommendations',
        details: result.error 
      });
    }

  } catch (error) {
    console.error('Recommendation generation error:', error);
    return res.status(500).json({ 
      error: 'Internal server error',
      details: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
    });
  }
}
