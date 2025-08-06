import OpenAI from 'openai';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Check if OpenAI API key is configured
  if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here') {
    return res.status(500).json({ 
      error: 'OpenAI API key not configured',
      details: 'Please set your OPENAI_API_KEY in .env.local file',
      currentKey: process.env.OPENAI_API_KEY ? 'Set but may be placeholder' : 'Not set'
    });
  }

  try {
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    // Simple test call
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "user",
          content: "Say 'OpenAI connection successful!' if you can read this."
        }
      ],
      max_tokens: 50,
    });

    return res.status(200).json({
      success: true,
      message: 'OpenAI API connection successful!',
      response: completion.choices[0].message.content,
      model: completion.model
    });

  } catch (error) {
    console.error('OpenAI test error:', error);
    
    let errorMessage = 'Unknown error';
    let errorDetails = error.message;

    if (error.status === 401) {
      errorMessage = 'Invalid API key';
      errorDetails = 'The OpenAI API key is invalid or expired';
    } else if (error.status === 429) {
      errorMessage = 'Rate limit exceeded';
      errorDetails = 'Too many requests or insufficient credits';
    } else if (error.status === 403) {
      errorMessage = 'Access denied';
      errorDetails = 'Your account may not have access to GPT-4';
    }

    return res.status(500).json({ 
      error: errorMessage,
      details: errorDetails,
      status: error.status,
      fullError: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
}
