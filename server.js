const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

const dataFilePath = path.join(__dirname, 'data', 'recipes.json');

app.use(cors()); 
app.use(express.json()); 


function readRecipes() {
  try {
    const data = fs.readFileSync(dataFilePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

function writeRecipes(recipes) {
  fs.writeFileSync(dataFilePath, JSON.stringify(recipes, null, 2));
}


app.post('/api/recipes', (req, res) => {
  const { title, ingredients, instructions, cookTime, difficulty } = req.body;

  if (!title || !ingredients || !instructions) {
    return res.status(400).json({ error: 'Title, ingredients, and instructions are required.' });
  }

  const newRecipe = {
    id: Date.now(),
    title,
    ingredients,
    instructions,
    cookTime: cookTime || '',
    difficulty: difficulty || 'medium',
  };

  const recipes = readRecipes();
  recipes.push(newRecipe);
  writeRecipes(recipes);

  res.status(201).json(newRecipe);
});


app.get('/api/recipes', (req, res) => {
  try {
    const recipes = readRecipes();
    res.json(recipes);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read recipes' });
  }
});


app.listen(PORT, () => {
  console.log(`Server running on port http://localhost:${PORT}`);
});

app.get('/', (req, res) => {
  res.send('Recipe API is running');
});

