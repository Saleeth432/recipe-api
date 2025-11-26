# Recipe Sharing API

## How to run the project locally

1. Clone the repository or unzip the project folder.
2. Run `npm install` to install dependencies.
3. Run `node server.js` to start the server.
4. Open your browser or Postman to:
   - GET all recipes: `http://localhost:3000/api/recipes`
   - POST a new recipe: `http://localhost:3000/api/recipes`

## Deployed API URL

https://recipe-api-4ni0.onrender.com

## API Endpoints

- **GET /api/recipes**
  - Returns all recipes as JSON.

- **POST /api/recipes**
  - Adds a new recipe.
  - Request body (JSON):
    ```json
    {
      "title": "Recipe Title",
      "ingredients": "List of ingredients",
      "instructions": "Cooking instructions",
      "cookTime": "Optional cook time",
      "difficulty": "Optional difficulty level (default: medium)"
    }
    ```
  - Returns the newly created recipe object.
