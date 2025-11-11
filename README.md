## MyRecipeBook (Expo + React Native)

### Run locally
- Install dependencies: `npm install`
- Start the app: `npm start`
- Press `i` for iOS Simulator, `a` for Android, or open in Expo Go.

### Features
- Splash screen (2–3s) -> Tabs (Home, Favorites)
- Home: FlatList of recipes, image + title, search by name, category chips
- Details: large image, title, bullet ingredients, numbered steps, Add to Favorites
- Favorites: persisted with AsyncStorage
- Navigation: Bottom Tabs + Home Stack
- Light/Dark theme via system preference

### Structure
- `App.js`: Navigation containers
- `src/data/recipes.js`: Local data
- `src/context/FavoritesContext.js`: Favorites state + persistence
- `src/screens/*`: Splash, Home, RecipeDetails, Favorites

### Notes
- Ready for future API integration by replacing `src/data/recipes.js` and lifting fetch logic.

