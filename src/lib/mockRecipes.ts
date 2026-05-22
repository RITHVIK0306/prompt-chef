import type { Recipe } from '@/types/recipe';

export type MockRecipeTemplate = Omit<Recipe, 'generatedAt' | 'isFavorite' | 'rating'>;

export const MOCK_RECIPES: MockRecipeTemplate[] = [
  {
    id: "spaghetti-carbonara",
    title: "Classic Spaghetti Carbonara",
    description: "An elegant and creamy Roman pasta dish made with eggs, hard cheese, cured pork, and black pepper. Simple, rich, and deeply satisfying.",
    prepTime: "10 minutes",
    cookTime: "15 minutes",
    servings: 4,
    difficulty: "Medium",
    cuisine: "Italian",
    ingredients: [
      "12 oz (340g) spaghetti",
      "5 oz (140g) pancetta or guanciale, cubed",
      "2 large whole eggs & 2 large egg yolks",
      "2 oz (60g) Pecorino Romano cheese, freshly grated",
      "2 oz (60g) Parmigiano-Reggiano cheese, freshly grated",
      "1 tbsp olive oil",
      "Freshly cracked black pepper to taste",
      "Coarse salt for pasta water"
    ],
    instructions: [
      "Bring a large pot of salted water to a rolling boil. Add spaghetti and cook until al dente.",
      "While pasta cooks, heat olive oil in a large skillet over medium heat. Add pancetta and sauté until crispy (about 5-7 minutes). Remove skillet from heat.",
      "In a medium bowl, whisk together the whole eggs, egg yolks, grated Pecorino Romano, and Parmigiano-Reggiano. Season generously with black pepper.",
      "Reserve 1 cup of pasta water, then drain the spaghetti. Immediately add the hot spaghetti to the skillet with pancetta and toss for 1 minute.",
      "Let the pan cool slightly, then pour the egg and cheese mixture over the pasta. Toss rapidly. Add reserved pasta water (a tablespoon at a time) to create a smooth, creamy sauce.",
      "Serve immediately, topped with extra cheese and fresh black pepper."
    ],
    tips: [
      "Never add cream to carbonara; the creaminess comes entirely from the emulsion of egg, cheese, and pasta water.",
      "Ensure the pan is not too hot when adding the eggs, or they will scramble instead of becoming a creamy sauce."
    ],
    nutritionNotes: "High in protein and calcium. Can be made gluten-free by substituting with high-quality gluten-free pasta.",
    tags: ["classic", "comfort food", "creamy", "savory"]
  },
  {
    id: "tuscan-garlic-chicken",
    title: "Tuscan Garlic Chicken",
    description: "Pan-seared chicken breasts smothered in a rich, creamy garlic sauce with spinach and sun-dried tomatoes. A low-carb favorite that feels incredibly premium.",
    prepTime: "15 minutes",
    cookTime: "20 minutes",
    servings: 4,
    difficulty: "Easy",
    cuisine: "Italian",
    ingredients: [
      "4 boneless, skinless chicken breasts",
      "1 tbsp olive oil",
      "1 cup heavy cream",
      "1/2 cup chicken broth",
      "1 tsp garlic powder & 4 cloves garlic, minced",
      "1 cup Italian seasoning",
      "1/2 cup Parmigiano-Reggiano, grated",
      "1 cup fresh baby spinach",
      "1/2 cup sun-dried tomatoes, chopped"
    ],
    instructions: [
      "Season chicken breasts generously with salt, pepper, and Italian seasoning.",
      "Heat olive oil in a large skillet over medium-high heat. Sear chicken for 5 minutes on each side until golden and cooked through. Transfer chicken to a plate.",
      "In the same skillet, add minced garlic and cook for 1 minute until fragrant.",
      "Pour in heavy cream, chicken broth, garlic powder, and grated parmesan. Whisk gently and bring to a simmer for 3 minutes.",
      "Add spinach and sun-dried tomatoes. Simmer until the spinach is wilted and the sauce thickens.",
      "Return chicken to the skillet, spooning the cream sauce over each breast. Cook for 2-3 minutes until heated through."
    ],
    tips: [
      "Use chicken cutlets or slice breasts in half horizontally to ensure faster and more even cooking.",
      "Serve over zucchini noodles or cauliflower mash to keep it keto-compliant."
    ],
    nutritionNotes: "Excellent high-protein, low-carb meal. Perfect for Keto or Gluten-Free diets.",
    tags: ["keto", "low-carb", "high-protein", "creamy", "one-pan"]
  },
  {
    id: "butter-chicken",
    title: "Butter Chicken (Murgh Makhani)",
    description: "Tender pieces of spiced chicken marinated in yogurt and seared, then simmered in a luscious, velvety tomato-butter cream sauce with Indian aromatic spices.",
    prepTime: "20 minutes",
    cookTime: "25 minutes",
    servings: 4,
    difficulty: "Medium",
    cuisine: "Indian",
    ingredients: [
      "1.5 lbs chicken thighs, cut into bite-sized pieces",
      "1/2 cup Greek yogurt",
      "2 tbsp lemon juice",
      "2 tbsp garam masala, cumin, and turmeric",
      "2 tbsp ginger-garlic paste",
      "4 tbsp butter & 1 cup heavy cream",
      "1 cup tomato puree",
      "1 large onion, finely chopped",
      "1 tsp chili powder"
    ],
    instructions: [
      "In a bowl, combine chicken, Greek yogurt, lemon juice, half the ginger-garlic paste, and half the garam masala, cumin, and turmeric. Marinate for 15-30 minutes.",
      "Heat 1 tbsp of butter in a large pan. Sear chicken pieces in batches until browned, about 3-4 minutes per side. Set aside.",
      "Melt remaining butter in the pan. Sauté chopped onions until golden and soft.",
      "Add remaining ginger-garlic paste, garam masala, cumin, turmeric, and chili powder. Cook for 1 minute.",
      "Stir in tomato puree and simmer for 10 minutes until sauce thickens.",
      "Stir in heavy cream and cooked chicken. Simmer on low heat for 8-10 minutes until chicken is tender and sauce clings beautifully. Garnish with cilantro."
    ],
    tips: [
      "Use chicken thighs instead of breasts for the juiciest, most authentic butter chicken experience.",
      "For a smoke infusion, use a small piece of hot charcoal placed in a small bowl inside the covered pot at the very end."
    ],
    nutritionNotes: "High-protein and rich in healthy fats. Gluten-free. Serve with basmati rice or garlic naan.",
    tags: ["high-protein", "comfort food", "spicy", "aromatic"]
  },
  {
    id: "thai-basil-chicken",
    title: "Spicy Thai Basil Chicken (Pad Kra Prow)",
    description: "A fast, fiery street-food favorite featuring finely chopped chicken stir-fried with fragrant holy basil, garlic, and fresh chilies in a savory soy-oyster sauce.",
    prepTime: "10 minutes",
    cookTime: "8 minutes",
    servings: 2,
    difficulty: "Easy",
    cuisine: "Thai",
    ingredients: [
      "1 lb (450g) ground or finely minced chicken",
      "2 cups fresh Thai holy basil or sweet basil leaves",
      "5 cloves garlic, minced & 3-5 Thai bird's eye chilies",
      "1 tbsp oyster sauce & 1 tbsp soy sauce",
      "1 tsp dark soy sauce & 1 tsp fish sauce",
      "1 tsp sugar & 2 tbsp vegetable oil",
      "2 large eggs (for frying)"
    ],
    instructions: [
      "Pound the garlic and Thai chilies together in a mortar and pestle into a coarse paste.",
      "In a small cup, mix oyster sauce, soy sauce, dark soy sauce, fish sauce, and sugar.",
      "Heat vegetable oil in a wok or large skillet over high heat. Add the chili-garlic paste and stir-fry for 30 seconds until extremely fragrant.",
      "Add the minced chicken and break it up with a spatula. Cook for 3-4 minutes until chicken is cooked through.",
      "Pour in the sauce mixture and stir-fry rapidly for 1-2 minutes until chicken is glazed.",
      "Turn off the heat, add the basil leaves, and fold them in until wilted from residual heat.",
      "Fry the eggs in a separate pan until crispy on the edges with a runny yolk. Serve chicken over jasmine rice, topped with a fried egg."
    ],
    tips: [
      "Using sweet basil is fine if holy basil is unavailable, though holy basil gives it that signature peppery bite.",
      "Keep the wok extremely hot to get the perfect smoky char on the stir-fry."
    ],
    nutritionNotes: "High protein, dairy-free, and low carb if served without rice. Easily made gluten-free with tamari.",
    tags: ["dairy-free", "quick", "spicy", "stir-fry"]
  },
  {
    id: "gourmet-beef-tacos",
    title: "Gourmet Beef Tacos",
    description: "Perfectly seasoned ground beef served in warm corn tortillas, topped with fresh diced avocado, chopped cilantro, finely minced onion, and a splash of lime juice.",
    prepTime: "10 minutes",
    cookTime: "15 minutes",
    servings: 4,
    difficulty: "Easy",
    cuisine: "Mexican",
    ingredients: [
      "1 lb ground beef (80/20 lean)",
      "1 packet taco seasoning or homemade blend (cumin, chili powder, oregano)",
      "8 small corn tortillas",
      "1 ripe avocado, diced",
      "1/2 cup red onion, finely minced",
      "1/2 cup fresh cilantro, chopped",
      "1 lime, cut into wedges",
      "1/2 cup cotija cheese or feta, crumbled"
    ],
    instructions: [
      "In a large skillet over medium-high heat, brown the ground beef, breaking it up as it cooks. Drain excess fat.",
      "Add the taco seasoning blend and 1/3 cup of water. Simmer on low heat for 5 minutes until water is absorbed and beef is juicy.",
      "Warm corn tortillas in a dry skillet over medium heat for 30 seconds on each side.",
      "Assemble tacos by adding a generous spoonful of seasoned beef onto each warm tortilla.",
      "Top with avocado, red onion, cilantro, and crumbled cotija cheese.",
      "Serve with lime wedges on the side for squeezing."
    ],
    tips: [
      "Always toast your corn tortillas; it enhances their flavor and stops them from breaking.",
      "Add a splash of beef broth instead of water when simmering the taco meat to make it richer."
    ],
    nutritionNotes: "Excellent source of iron and healthy monounsaturated fats. Gluten-free naturally.",
    tags: ["gluten-free", "quick", "family-friendly", "savory"]
  },
  {
    id: "black-bean-quesadillas",
    title: "Vegetarian Black Bean Quesadillas",
    description: "Crispy, golden-brown tortillas stuffed with seasoned black beans, sweet corn, melted Monterey Jack cheese, and fresh cilantro. A quick vegetarian favorite.",
    prepTime: "10 minutes",
    cookTime: "10 minutes",
    servings: 2,
    difficulty: "Easy",
    cuisine: "Mexican",
    ingredients: [
      "1 can (15 oz) black beans, drained and rinsed",
      "1/2 cup sweet corn kernels",
      "1 tsp cumin & 1/2 tsp chili powder",
      "4 flour tortillas",
      "1.5 cups Monterey Jack cheese, shredded",
      "2 tbsp fresh cilantro, chopped",
      "1 tbsp butter or olive oil (for griddle)",
      "Sour cream & salsa for serving"
    ],
    instructions: [
      "In a medium bowl, mash half of the black beans with a fork. Mix in the remaining whole beans, corn, cumin, chili powder, and chopped cilantro.",
      "Place two tortillas flat on a cutting board. Sprinkle a thin layer of cheese over them.",
      "Spread the bean and corn mixture evenly over the cheese. Top with the remaining cheese, then cover with the other two tortillas.",
      "Melt butter or heat oil in a large skillet over medium heat.",
      "Cook each quesadilla for 3-4 minutes per side until the tortilla is beautifully golden and crispy, and cheese is completely melted.",
      "Cut into quarters and serve with sour cream and fresh salsa."
    ],
    tips: [
      "Mashing some of the black beans acts as 'glue' to keep the quesadilla fillings from falling out.",
      "Cook on medium-low if cheese is not fully melted by the time the tortilla gets crispy."
    ],
    nutritionNotes: "High fiber and vegetarian-friendly. Provides slow-release complex carbohydrates.",
    tags: ["vegetarian", "kid-friendly", "quick", "high-fiber"]
  },
  {
    id: "greek-salmon-salad",
    title: "Greek Salmon Salad",
    description: "Crispy pan-seared salmon served over a crisp bed of romaine lettuce, cucumbers, cherry tomatoes, Kalamata olives, and rich feta cheese, drizzled with Greek vinaigrette.",
    prepTime: "15 minutes",
    cookTime: "10 minutes",
    servings: 2,
    difficulty: "Easy",
    cuisine: "Mediterranean",
    ingredients: [
      "2 salmon fillets (skin-on)",
      "1 head romaine lettuce, chopped",
      "1 large cucumber, sliced",
      "1 cup cherry tomatoes, halved",
      "1/2 cup Kalamata olives, pitted",
      "1/2 cup feta cheese, crumbled",
      "2 tbsp olive oil & 1 tbsp red wine vinegar",
      "1 tsp dried oregano",
      "Lemon wedges for serving"
    ],
    instructions: [
      "Pat salmon fillets dry with paper towels. Season both sides with salt, pepper, and dried oregano.",
      "Heat 1 tbsp of olive oil in a skillet over medium-high heat. Sear salmon skin-side down for 5 minutes until crispy. Flip and cook for another 3-4 minutes.",
      "In a large salad bowl, combine romaine lettuce, cucumber, cherry tomatoes, Kalamata olives, and feta cheese.",
      "In a small jar, whisk red wine vinegar, remaining olive oil, oregano, and a pinch of salt to make the dressing.",
      "Drizzle dressing over the salad and toss gently to combine.",
      "Plate the salad, place a seared salmon fillet on top, and serve with fresh lemon wedges."
    ],
    tips: [
      "To get super crispy salmon skin, ensure the pan is fully hot before the fish touches it, and don't move it while searing skin-down.",
      "Double the dressing recipe to use as a marinade for the salmon."
    ],
    nutritionNotes: "Rich in Omega-3 fatty acids, high-protein, keto-friendly, and gluten-free.",
    tags: ["omega-3", "keto", "gluten-free", "healthy", "high-protein"]
  },
  {
    id: "hummus-falafel-plate",
    title: "Creamy Hummus & Falafel Plate",
    description: "A gorgeous, fully vegan Mediterranean spread featuring velvety homemade hummus, crispy herb-infused falafels, fresh cucumbers, and warmed pita bread.",
    prepTime: "15 minutes",
    cookTime: "10 minutes",
    servings: 2,
    difficulty: "Medium",
    cuisine: "Mediterranean",
    ingredients: [
      "1 can (15 oz) chickpeas, drained (reserve 2 tbsp liquid)",
      "3 tbsp tahini & 2 tbsp olive oil",
      "1 clove garlic & 1 lemon, juiced",
      "6-8 pre-made baked or fried falafels",
      "1 cup English cucumber, sliced",
      "2 flatbreads or pita breads, warmed",
      "1/2 tsp paprika & fresh parsley for garnish"
    ],
    instructions: [
      "In a food processor, blend tahini and lemon juice for 1 minute until creamy.",
      "Add chickpeas, garlic, olive oil, a pinch of salt, and reserved chickpea liquid. Blend for 2-3 minutes until completely smooth.",
      "Warm the falafels according to package instructions (oven baking is recommended to keep them crispy).",
      "Toast or warm the pita bread on a dry skillet until soft and fragrant.",
      "Spread a generous layer of hummus onto a wide plate. Make a well in the center and drizzle with extra virgin olive oil and a sprinkle of paprika.",
      "Arrange the hot falafels, cucumber slices, and warm pita bread alongside. Garnish hummus with chopped fresh parsley."
    ],
    tips: [
      "For ultra-smooth hummus, pinch the skins off the chickpeas before blending. It takes 5 minutes but elevates the texture.",
      "If the hummus is too thick, add ice water a teaspoon at a time while blending."
    ],
    nutritionNotes: "100% Vegan, high in plant protein, dietary fiber, and healthy fats from sesame tahini.",
    tags: ["vegan", "vegetarian", "healthy", "high-fiber", "dairy-free"]
  },
  {
    id: "classic-smash-burger",
    title: "Classic Smash Burger",
    description: "Two crispy-edged, caramelized beef patties topped with melted American cheese, griddled onions, and chef's special burger sauce inside a toasted brioche bun.",
    prepTime: "10 minutes",
    cookTime: "6 minutes",
    servings: 2,
    difficulty: "Medium",
    cuisine: "American",
    ingredients: [
      "1/2 lb (225g) ground beef (80/20 fat ratio), divided into four balls",
      "4 slices American cheese",
      "2 brioche buns, split",
      "1/2 yellow onion, thinly sliced",
      "2 tbsp butter (for buns and grill)",
      "2 tbsp mayonnaise & 1 tbsp ketchup",
      "1 tsp yellow mustard & 1 tsp pickle juice"
    ],
    instructions: [
      "Prepare the burger sauce: in a small bowl, whisk mayonnaise, ketchup, mustard, and pickle juice together until smooth. Set aside.",
      "Butter the split sides of the brioche buns and toast them in a hot pan until golden brown. Set toasted buns aside.",
      "Heat a heavy cast-iron skillet or griddle over high heat until smoking hot.",
      "Place two beef balls on the griddle. Place a handful of sliced onions on top of each. Using a heavy spatula, press down forcefully on each ball until extremely flat.",
      "Cook without moving for 2 minutes to form a dark, crispy crust. Season with salt and pepper.",
      "Scrape under the patties completely, flip, and immediately top each patty with a slice of American cheese. Cook for 1 minute.",
      "Stack two patties together and place on the toasted bottom bun. Spread burger sauce on the top bun, close, and serve hot."
    ],
    tips: [
      "Do not use lean beef; 80/20 ratio is required for the fat to fry the edges of the beef and create those crispy lace edges.",
      "Use parchment paper between your spatula and the beef ball to prevent the spatula from sticking when smashing."
    ],
    nutritionNotes: "Indulgent, high protein, and high calorie comfort classic. Low carb if served as a lettuce wrap.",
    tags: ["comfort food", "high-protein", "savory", "classic"]
  },
  {
    id: "avocado-toast",
    title: "Avocado Toast with Poached Egg",
    description: "Thick-cut artisanal sourdough bread toasted to perfection, topped with creamy seasoned avocado mash, a perfectly runny poached egg, and everything bagel seasoning.",
    prepTime: "5 minutes",
    cookTime: "5 minutes",
    servings: 1,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: [
      "1 thick slice sourdough or artisanal bread",
      "1/2 ripe avocado",
      "1 large fresh egg",
      "1 tsp lemon juice & 1 tsp olive oil",
      "1/2 tsp everything bagel seasoning or red pepper flakes",
      "1 tsp vinegar (for poaching water)"
    ],
    instructions: [
      "Toast the sourdough bread until deeply golden and crispy.",
      "In a small bowl, mash the avocado with lemon juice, olive oil, salt, and pepper.",
      "Bring a small pot of water to a gentle simmer. Add the vinegar. Swirl the water to create a whirlpool, then gently drop the egg into the center.",
      "Poach the egg for exactly 3 minutes. Remove with a slotted spoon and drain on a paper towel.",
      "Spread the seasoned avocado mash evenly over the warm toasted sourdough.",
      "Place the poached egg on top. Sprinkle with everything bagel seasoning and a drizzle of olive oil. Serve immediately."
    ],
    tips: [
      "Fresh eggs are critical for poaching; their whites are firmer and won't disperse into wisps in the water.",
      "Rub a cut clove of garlic lightly over the toasted sourdough before spreading the avocado for a subtle garlic flavor."
    ],
    nutritionNotes: "Excellent breakfast option. Rich in healthy monounsaturated fats and high-quality egg protein.",
    tags: ["breakfast", "vegetarian", "healthy", "quick"]
  },
  {
    id: "herb-omelette",
    title: "Fluffy Herb & Cheese Omelette",
    description: "A classic French-style omelette, pale and smooth on the outside, soft and custard-like on the inside, infused with fresh chives, parsley, and gruyère cheese.",
    prepTime: "5 minutes",
    cookTime: "5 minutes",
    servings: 1,
    difficulty: "Medium",
    cuisine: "French",
    ingredients: [
      "3 large fresh eggs",
      "1 tbsp unsalted butter",
      "1/4 cup Gruyère or Cheddar cheese, grated",
      "1 tbsp fresh chives and parsley, finely chopped",
      "Pinch of salt and white pepper"
    ],
    instructions: [
      "Crack eggs into a bowl. Season with salt, pepper, and chopped herbs. Whisk vigorously with a fork until whites and yolks are fully blended.",
      "Melt butter in an 8-inch non-stick skillet over medium-low heat. It should bubble but not brown.",
      "Pour in the eggs. Immediately start shaking the pan back and forth while stirring the eggs constantly with a rubber spatula.",
      "Once the eggs are mostly set but still custard-like on top, sprinkle the cheese down the middle of the omelette.",
      "Gently roll the omelette into a cylinder or fold in half.",
      "Slide the omelette onto a plate. Brush with a tiny bit of melted butter for a glossy finish."
    ],
    tips: [
      "Use a non-stick pan that is in perfect condition so the omelette rolls smoothly.",
      "Shaking and stirring rapidly creates tiny curds, resulting in an exceptionally silky, fluffy texture."
    ],
    nutritionNotes: "Keto, Gluten-Free, and high-protein breakfast or light dinner.",
    tags: ["breakfast", "vegetarian", "keto", "gluten-free", "quick"]
  },
  {
    id: "chocolate-souffles",
    title: "Chocolate Soufflé",
    description: "An incredibly decadent, airy French dessert featuring a rich chocolate base lightened with whipped egg whites, rising beautifully out of its ramekin.",
    prepTime: "15 minutes",
    cookTime: "15 minutes",
    servings: 2,
    difficulty: "Hard",
    cuisine: "French",
    ingredients: [
      "3 oz (85g) high-quality dark chocolate (60% cacao or higher)",
      "2 tbsp unsalted butter & 1 tbsp butter for ramekins",
      "3 large eggs, separated into yolks and whites",
      "2 tbsp white granulated sugar",
      "1/4 tsp cream of tartar",
      "Powdered sugar for dusting"
    ],
    instructions: [
      "Preheat oven to 375°F (190°C). Brush two 6 oz ramekins with melted butter using upward strokes. Dust the inside with sugar, shaking out the excess.",
      "Melt the dark chocolate and 2 tbsp butter together in a heatproof bowl set over a pot of simmering water (double boiler). Let cool slightly, then whisk in the egg yolks.",
      "In a clean bowl, whip egg whites and cream of tartar until soft peaks form. Gradually add sugar, whipping until stiff, glossy peaks form.",
      "Gently fold one-third of the whipped egg whites into the chocolate mixture to lighten it.",
      "Delicately fold in the remaining egg whites in two batches, being careful not to deflate the batter.",
      "Divide the batter between the ramekins. Run your thumb around the inside edge to create a small gap (helps it rise straight). Bake for 13-15 minutes without opening the oven. Dust with powdered sugar and serve immediately."
    ],
    tips: [
      "Brushing ramekins with vertical butter strokes encourages the soufflé to rise perfectly straight upwards.",
      "Do NOT open the oven door during the first 12 minutes of baking, or the cold air will cause them to collapse."
    ],
    nutritionNotes: "Indulgent gourmet dessert. Gluten-free.",
    tags: ["dessert", "vegetarian", "chocolate", "gluten-free"]
  },
  {
    id: "fresh-spring-rolls",
    title: "Fresh Spring Rolls with Peanut Sauce",
    description: "Crisp, colorful julienned vegetables and fresh mint wrapped in delicate translucent rice paper rolls, served with a rich, savory-sweet peanut dipping sauce.",
    prepTime: "20 minutes",
    cookTime: "0 minutes",
    servings: 2,
    difficulty: "Easy",
    cuisine: "Thai",
    ingredients: [
      "6 round rice paper wrappers",
      "1 cup English cucumber, julienned",
      "1 cup carrots, julienned",
      "1 cup red bell pepper, julienned",
      "1/2 cup fresh mint & cilantro leaves",
      "1/2 cup creamy peanut butter & 1 tbsp soy sauce",
      "1 tbsp maple syrup & 1 tbsp lime juice",
      "2-3 tbsp warm water (for sauce)"
    ],
    instructions: [
      "Prepare the peanut sauce: in a small bowl, whisk peanut butter, soy sauce, maple syrup, lime juice, and warm water together until smooth and creamy. Set aside.",
      "Fill a shallow bowl with warm water.",
      "Dip one rice paper wrapper in the water for 5-10 seconds until soft but still slightly stiff. Lay it flat on a clean cutting board.",
      "Place a few mint and cilantro leaves in the center. Top with small handfuls of cucumber, carrot, and bell pepper.",
      "Fold the bottom of the wrapper up over the filling, fold in the sides, and roll tightly like a burrito.",
      "Repeat with remaining wrappers. Cut rolls in half diagonally and serve immediately with peanut sauce."
    ],
    tips: [
      "Don't over-soak the rice paper; it continues to soften as you assemble the rolls. If it's too wet, it will tear easily.",
      "Keep julienned veggies thin and uniform for easier wrapping and a prettier bite."
    ],
    nutritionNotes: "Vegan, healthy, gluten-free, dairy-free, and high in fresh micronutrients.",
    tags: ["vegan", "vegetarian", "raw", "gluten-free", "healthy", "no-cook"]
  },
  {
    id: "vegan-chia-pudding",
    title: "Vegan Berry Chia Pudding",
    description: "A superfood-dense breakfast or dessert of chia seeds soaked in creamy almond milk, layered with a sweet mixed berry compote and topped with fresh fruit.",
    prepTime: "10 minutes",
    cookTime: "0 minutes",
    servings: 2,
    difficulty: "Easy",
    cuisine: "Any",
    ingredients: [
      "1/4 cup chia seeds",
      "1 cup unsweetened almond milk (or coconut milk)",
      "1 tbsp maple syrup or agave",
      "1/2 tsp vanilla extract",
      "1 cup mixed berries (fresh or frozen)",
      "1 tsp lemon juice & fresh berries for topping"
    ],
    instructions: [
      "In a jar or medium bowl, whisk together chia seeds, almond milk, maple syrup, and vanilla extract.",
      "Let sit for 5 minutes, then stir thoroughly again to prevent the seeds from clumping. Cover and refrigerate for at least 4 hours (or overnight) until thick.",
      "If using frozen berries, heat them in a small saucepan with lemon juice for 5 minutes, mashing slightly, to make a compote. Let cool.",
      "Layer the chia pudding and cooled berry compote in small serving glasses.",
      "Top with fresh berries, coconut flakes, or a drizzle of maple syrup."
    ],
    tips: [
      "Stirring a second time after 5-10 minutes is the secret to a perfectly uniform chia pudding with no hard seed clumps.",
      "Use canned coconut milk for an ultra-thick, dessert-like texture."
    ],
    nutritionNotes: "Rich in fiber, Omega-3 fatty acids, plant protein, and antioxidants. Vegan, dairy-free, gluten-free.",
    tags: ["vegan", "breakfast", "gluten-free", "healthy", "superfood"]
  },
  {
    id: "chana-masala",
    title: "Spicy Chana Masala",
    description: "An authentic North Indian chickpea curry cooked in a robust, tangy, onion-tomato gravy flavored with ginger, garlic, and freshly toasted garam masala.",
    prepTime: "10 minutes",
    cookTime: "25 minutes",
    servings: 4,
    difficulty: "Easy",
    cuisine: "Indian",
    ingredients: [
      "2 cans (15 oz) chickpeas, drained and rinsed",
      "1 large onion, finely chopped",
      "2 large tomatoes, pureed",
      "1 tbsp ginger-garlic paste",
      "2 tbsp chana masala powder (or garam masala + cumin + amchur)",
      "1 tsp turmeric & 1 tsp chili powder",
      "2 tbsp vegetable oil",
      "1/2 cup fresh cilantro, chopped",
      "Lemon juice to finish"
    ],
    instructions: [
      "Heat vegetable oil in a large saucepan over medium heat. Sauté chopped onions until golden brown, about 6-8 minutes.",
      "Add ginger-garlic paste and sauté for 1 minute until fragrant.",
      "Stir in pureed tomatoes, turmeric, chili powder, and chana masala seasoning. Cook for 5-6 minutes until the oil starts to separate from the gravy.",
      "Add the chickpeas and 1 cup of water. Stir well, mashing a small handful of chickpeas against the side of the pot to thicken the sauce.",
      "Cover and simmer on medium-low heat for 15 minutes, allowing chickpeas to absorb the spices.",
      "Uncover, stir in cilantro and a squeeze of fresh lemon juice, and serve warm with basmati rice or flatbread."
    ],
    tips: [
      "Mashing a few chickpeas is the professional chef's secret to creating a thick, restaurant-style curry gravy.",
      "A pinch of amchur (dried mango powder) adds the perfect authentic sour tang to the chickpeas."
    ],
    nutritionNotes: "100% Vegan, high-fiber, gluten-free, dairy-free, and high in plant-based iron and protein.",
    tags: ["vegan", "vegetarian", "gluten-free", "healthy", "spicy"]
  }
];
