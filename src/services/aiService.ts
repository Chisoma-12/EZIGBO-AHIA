import { GoogleGenerativeAI } from '@google/generative-ai';
import { Product } from '../types';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function getProductMarketingPitch(product: Product) {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
    const prompt = `You are a viral Nigerian content creator and marketer. Create a short, high-energy marketing pitch for this product: "${product.name}". 
    It costs ${product.price} Naira. 
    The category is ${product.category}. 
    Use Nigerian slang (like "Omo", "Better soup na money kill am", etc.) but keep it professional enough for clear commerce. Max 40 words.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('AI Pitch generation failed:', error);
    return `Special offer on ${product.name}! Quality you can trust at ₦${product.price.toLocaleString()}. Grab yours now!`;
  }
}

export async function getRecommendedProducts(userInterests: string[]) {
  // In a real app, this would query the DB with Gemini embeddings.
  // For now, it simulates a personalized recommendation.
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(["p1", "p3"]); // Ofada Rice and Palm Oil
    }, 1000);
  });
}
