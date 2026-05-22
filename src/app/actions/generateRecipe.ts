'use server';

import { randomUUID } from 'crypto';
import type { Recipe, GenerateRecipeRequest } from '@/types/recipe';
import { MOCK_RECIPES } from '@/lib/mockRecipes';

// ---------------------------------------------------------------------------
// Prompt builder
// ---------------------------------------------------------------------------

function buildPrompt(request: GenerateRecipeRequest): string {
  const { ingredients, dietaryPreferences = [], cuisineStyle = 'Any', mealType = '' } = request;

  const dietaryNote = dietaryPreferences.length > 0
    ? `The recipe MUST be ${dietaryPreferences.join(', ')}.`
    : '';

  const cuisineNote = cuisineStyle && cuisineStyle !== 'Any'
    ? `The cuisine style should be ${cuisineStyle}.`
    : '';

  const mealNote = mealType ? `This is for ${mealType}.` : '';

  return `You are a professional chef and recipe writer. Create ONE detailed recipe using the following ingredients as the primary ingredients.

INGREDIENTS PROVIDED: ${ingredients.join(', ')}

${dietaryNote}
${cuisineNote}
${mealNote}

Return ONLY a valid JSON object matching this exact schema (no markdown, no explanation, just raw JSON):

{
  "title": "string (creative, descriptive recipe name)",
  "description": "string (2-3 sentence appetizing description)",
  "prepTime": "string (e.g. '10 minutes')",
  "cookTime": "string (e.g. '25 minutes')",
  "servings": number,
  "difficulty": "Easy" | "Medium" | "Hard",
  "cuisine": "string (e.g. 'Italian', 'Fusion')",
  "ingredients": ["string array of ingredients with quantities"],
  "instructions": ["string array of numbered cooking steps"],
  "tips": ["string array of 2-3 chef tips"],
  "nutritionNotes": "string (brief note about nutritional highlights)",
  "tags": ["array of 3-5 relevant tags like 'quick', 'comfort food', 'healthy', etc"]
}`;
}

// ---------------------------------------------------------------------------
// Fallback: deterministic mock recipe (used when no API key is set)
// ---------------------------------------------------------------------------

function buildMockRecipe(request: GenerateRecipeRequest): Recipe {
  const { ingredients = [], dietaryPreferences = [], cuisineStyle = 'Any', mealType = '' } = request;
  
  let bestRecipe: any = null;
  let highestScore = 0;

  for (const mock of MOCK_RECIPES) {
    let score = 0;
    
    // 1. Check dietary restrictions. If any preference is missing, discard
    let satisfiesDiet = true;
    for (const pref of dietaryPreferences) {
      const prefLower = pref.toLowerCase();
      const hasTag = mock.tags.some(t => t.toLowerCase() === prefLower);
      const inDesc = mock.description.toLowerCase().includes(prefLower);
      const inNutr = mock.nutritionNotes?.toLowerCase().includes(prefLower) ?? false;
      
      if (!hasTag && !inDesc && !inNutr) {
        satisfiesDiet = false;
        break;
      }
    }

    if (!satisfiesDiet) continue;

    // 2. Score ingredient match
    for (const ing of ingredients) {
      const ingLower = ing.toLowerCase().trim();
      if (!ingLower) continue;

      const inIngredients = mock.ingredients.some(i => i.toLowerCase().includes(ingLower));
      if (inIngredients) {
        score += 5.0; // Ingredient matched in ingredient list
      } else {
        const inTitle = mock.title.toLowerCase().includes(ingLower);
        const inTags = mock.tags.some(t => t.toLowerCase().includes(ingLower));
        if (inTitle) {
          score += 2.0;
        } else if (inTags) {
          score += 1.0;
        }
      }
    }

    // 3. Score cuisine match
    if (cuisineStyle && cuisineStyle !== 'Any') {
      const cuisineLower = cuisineStyle.toLowerCase();
      if (mock.cuisine.toLowerCase() === cuisineLower) {
        score += 4.0;
      }
    }

    // 4. Score meal type match
    if (mealType) {
      const mealLower = mealType.toLowerCase();
      const hasMealTag = mock.tags.some(t => t.toLowerCase() === mealLower);
      const inTitle = mock.title.toLowerCase().includes(mealLower);
      if (hasMealTag || inTitle) {
        score += 3.0;
      }
    }

    if (score > highestScore) {
      highestScore = score;
      bestRecipe = mock;
    }
  }

  // If matched recipe is found, return it
  if (bestRecipe) {
    return {
      ...bestRecipe,
      id: randomUUID(),
      generatedAt: new Date().toISOString(),
      isFavorite: false,
    };
  }

  // Fallback: procedural recipe
  const main = ingredients[0] ?? 'ingredients';
  const second = ingredients[1] ?? 'herbs';

  return {
    id: randomUUID(),
    title: `${main.charAt(0).toUpperCase() + main.slice(1)} & ${second} Delight`,
    description: `A beautifully crafted dish that highlights the natural flavors of ${main} and ${second}. Perfect for a satisfying meal any time of day. This recipe is simple yet impressive enough to serve guests.`,
    prepTime: '15 minutes',
    cookTime: '25 minutes',
    servings: 4,
    difficulty: 'Easy',
    cuisine: cuisineStyle !== 'Any' ? cuisineStyle : 'Fusion',
    ingredients: [
      `2 cups ${main}, prepared`,
      `1 cup ${second}`,
      ...ingredients.slice(2).map(i => `1 serving ${i}`),
      '2 tbsp olive oil',
      'Salt and freshly ground pepper to taste',
      '2 cloves garlic, minced',
      '1 lemon, juiced and zested',
    ],
    instructions: [
      `Prepare all your ingredients: wash and chop the ${main} into bite-sized pieces. Rinse the ${second} thoroughly.`,
      'Heat olive oil in a large skillet or pan over medium-high heat until shimmering.',
      `Add the garlic and sauté for 1 minute until fragrant, being careful not to burn.`,
      `Add the ${main} to the pan and cook for 8-10 minutes, stirring occasionally, until golden and cooked through.`,
      `Incorporate the ${second} and remaining ingredients. Toss gently to combine.`,
      'Season generously with salt, pepper, and lemon juice. Adjust to taste.',
      'Cook for another 3-5 minutes until everything is heated through and beautifully coated.',
      'Remove from heat. Garnish with lemon zest and serve immediately while hot.',
    ],
    tips: [
      `For extra depth of flavor, marinate the ${main} in lemon juice and olive oil for 20 minutes before cooking.`,
      'Don\'t overcrowd the pan — cook in batches if necessary to ensure even browning.',
      'Leftovers keep well in an airtight container for up to 3 days in the refrigerator.',
    ],
    nutritionNotes: `Rich in protein from ${main}. ${second} adds essential vitamins and minerals. A balanced, wholesome meal.`,
    tags: ['quick', 'wholesome', 'family-friendly', 'customizable'],
    generatedAt: new Date().toISOString(),
    isFavorite: false,
  };
}

// ---------------------------------------------------------------------------
// Main Server Action
// ---------------------------------------------------------------------------

export async function generateRecipeAction(
  request: GenerateRecipeRequest
): Promise<{ success: true; recipe: Recipe } | { success: false; error: string }> {
  const apiKey = process.env.GEMINI_API_KEY ?? process.env.OPENAI_API_KEY ?? '';

  // No API key — use mock
  if (!apiKey) {
    // Simulate network delay for realism
    await new Promise(resolve => setTimeout(resolve, 1800));
    return { success: true, recipe: buildMockRecipe(request) };
  }

  // -------------------------------------------------------------------------
  // Gemini API path — tries models in order until one succeeds
  // -------------------------------------------------------------------------
  if (process.env.GEMINI_API_KEY) {
    // Model list verified against the live API — ordered by capability/quota
    const GEMINI_MODELS = [
      'gemini-2.0-flash',
      'gemini-2.0-flash-lite',
      'gemini-2.5-flash-lite',
      'gemini-2.5-flash',
      'gemini-flash-latest',
    ];

    const prompt = buildPrompt(request);
    let lastError = '';

    for (const model of GEMINI_MODELS) {
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`;

        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.8,
              topP: 0.95,
              maxOutputTokens: 2048,
            },
          }),
        });

        if (res.status === 429) {
          // Quota exhausted on this model — try the next one
          const body = await res.text();
          console.warn(`Gemini quota exhausted for ${model}, trying next model...`, body);
          lastError = 'rate_limit';
          continue;
        }

        if (!res.ok) {
          const err = await res.text();
          console.error(`Gemini API error (${model}):`, err);
          lastError = 'api_error';
          continue;
        }

        const data = await res.json() as {
          candidates: Array<{
            content: { parts: Array<{ text: string }> };
          }>;
        };

        const raw = data.candidates?.[0]?.content?.parts?.[0]?.text ?? '';

        // Strip any markdown code fences if present
        const jsonStr = raw.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
        const parsed = JSON.parse(jsonStr) as Omit<Recipe, 'id' | 'generatedAt' | 'isFavorite'>;

        return {
          success: true,
          recipe: {
            ...parsed,
            id: randomUUID(),
            generatedAt: new Date().toISOString(),
            isFavorite: false,
          },
        };
      } catch (err) {
        console.error(`Recipe generation failed (${model}):`, err);
        lastError = 'parse_error';
        continue;
      }
    }

    // All Gemini models exhausted — fall through to OpenAI if available
    console.warn(`All Gemini models failed (last error: ${lastError}). Trying OpenAI...`);
  }

  // -------------------------------------------------------------------------
  // OpenAI API path (runs if Gemini key absent OR all Gemini models failed)
  // -------------------------------------------------------------------------
  if (process.env.OPENAI_API_KEY) {
    try {
      const prompt = buildPrompt(request);
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content: 'You are a professional chef. Always respond with valid JSON only.',
            },
            { role: 'user', content: prompt },
          ],
          temperature: 0.8,
          max_tokens: 2048,
          response_format: { type: 'json_object' },
        }),
      });

      if (!res.ok) {
        const err = await res.text();
        console.error('OpenAI API error:', err);
        // Fall through to mock below
      } else {
        const data = await res.json() as {
          choices: Array<{ message: { content: string } }>;
        };

        const raw = data.choices?.[0]?.message?.content ?? '';
        const parsed = JSON.parse(raw) as Omit<Recipe, 'id' | 'generatedAt' | 'isFavorite'>;

        return {
          success: true,
          recipe: {
            ...parsed,
            id: randomUUID(),
            generatedAt: new Date().toISOString(),
            isFavorite: false,
          },
        };
      }
    } catch (err) {
      console.error('OpenAI generation failed:', err);
      // Fall through to mock below
    }
  }

  // -------------------------------------------------------------------------
  // Final fallback: built-in mock (always succeeds)
  // -------------------------------------------------------------------------
  console.warn('All AI providers failed or unavailable. Using mock recipe generator.');
  return { success: true, recipe: buildMockRecipe(request) };
}


export async function rateRecipeAction(
  recipeId: string,
  rating: number
): Promise<{ success: boolean }> {
  // In a real app this would persist to a DB
  console.log(`Recipe ${recipeId} rated ${rating}/5`);
  return { success: true };
}
