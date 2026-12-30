# Good Food

Good Food is a food-related website that I developed as part of my Advanced Client-Side Development coursework. The website allows users to explore a variety of recipes from around the world, save their favourites, and manage their own recipes.

The interesting part of this website is that users can also add their own recipes and share them with the Good Food community, making it a place where food lovers can discover new dishes and share their cooking ideas with others.

## Live Website

https://lisarap.github.io/recipe-collection/

## GitHub Repository

https://github.com/lisarap/recipe-collection

## Technologies Used

- React
- TypeScript
- Vite
- CSS
- React Router
- Zustand
- Axios
- Vitest
- React Testing Library
- GitHub Actions
- GitHub Pages

## Features

### Explore Recipes

- Browse 30 default recipes.
- Search for recipes by name.
- Filter recipes by category.
- View ingredients, cooking instructions and cooking time.
- Browse recipes published by users within the current application session.

### My Recipes

- Create new recipes.
- Edit and delete personal recipes.
- Upload an optional recipe image.
- Keep newly created recipes private.
- Publish recipes after confirmation.

Users can only manage recipes they have created. Default recipes
cannot be edited or deleted. Once a recipe is published, it cannot
be made private again.

### Saved Recipes

Users can save and remove their favourite recipes using the bookmark
button. Each username has a separate saved recipe collection.

### Authentication

The application includes simulated registration, login and logout functionality.

Protected routes prevent visitors who are not logged in from accessing personal recipe management pages through normal navigation.

Visitors are prompted to sign in or create an account when they try to access restricted features.

### Additional Features

- Responsive layouts for mobile and laptop screens.
- Form validation and error messages.
- Loading, empty and error states.
- Keyboard navigation and visible focus indicators.
- Confirmation messages for publishing and deleting recipes.
- About, Contact and Privacy Policy pages.

## Installation and Setup

### Prerequisites

Make sure Node.js, npm and Git are installed on your computer.

Node.js 24 is recommended to match the deployment workflow.

### 1. Clone the repository

```bash
git clone https://github.com/lisarap/recipe-collection.git
```

### 2. Open the project directory

```bash
cd recipe-collection
```

### 3. Install dependencies

```bash
npm ci
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

### 5. Build the application

```bash
npm run build
```

### 6. Preview the production build

```bash
npm run preview
```

## Demo Login

The following credentials can be used to test the application.

| Field | Value |
|---|---|
| Username | demo |
| Password | demo123 |

A different valid username can also be used with the same demo
password to test recipe ownership and separate saved collections.

This is a simulated authentication system. Real passwords should
not be entered.

## Project Structure

```text
src/
├── assets/
├── components/
├── pages/
├── services/
├── store/
├── testing/
├── types/
├── App.tsx
├── main.tsx
└── index.css

public/
├── data/
│   └── recipes.json
└── images/
```

- components - Reusable components such as recipe cards, forms and navigation.
- pages - Individual pages of the application.
- services - Functions responsible for loading recipe data.
- store - Zustand stores used to manage application state.
- testing - Automated unit and component tests.
- types - TypeScript types used throughout the application.
- public/data - Contains the default recipe information.
- public/images - Contains recipe photographs and website images.

## JSON Data Structure

The default recipe data is stored in:

```text
public/data/recipes.json
```

The file contains an array of 30 recipe objects.

Each recipe contains the following properties.

| Property | Data type | Description |
|---|---|---|
| id | number | Unique recipe identifier |
| name | string | Name of the recipe |
| category | string | Recipe category |
| cookingTime | number | Cooking time in minutes |
| description | string | Short recipe description |
| image | string | Path to the recipe image |
| ingredients | string[] | List of ingredients |
| instructions | string[] | Cooking instructions |

### Example Recipe

```json
{
  "id": 1,
  "name": "Spaghetti Bolognese",
  "category": "Dinner",
  "cookingTime": 40,
  "description": "A simple pasta dish with a rich tomato and meat sauce.",
  "image": "images/spaghetti.jpg",
  "ingredients": [
    "Spaghetti",
    "Minced beef",
    "Tomato sauce",
    "Onion",
    "Garlic"
  ],
  "instructions": [
    "Cook the spaghetti.",
    "Fry the onion, garlic and beef.",
    "Add tomato sauce and simmer.",
    "Serve with spaghetti."
  ]
}
```

Axios is used to retrieve the JSON data through the recipe service.
The recipes are then stored in Zustand and displayed through React
components.

The application handles loading, successful responses, empty results
and errors.

User-created recipes also contain additional properties such as
ownerId, isUserRecipe and isPublished to manage ownership and
visibility.

## State Management

React's useState hook is used to manage local state, including form
inputs, search text, validation errors and popup visibility.

Zustand is used to manage state shared between components and pages.

The application contains three main stores.

| Store | Purpose |
|---|---|
| useRecipeStore | Loading, creating, editing, deleting and publishing recipes |
| useAuthStore | Managing login status and the current user |
| useSavedRecipesStore | Managing each user's saved recipe IDs |

## Form Validation

The recipe form checks user input before saving a recipe.

- Recipe names must contain at least 3 characters.
- Cooking time must be a positive whole number.
- Descriptions must contain at least 10 characters.
- At least one ingredient must be provided.
- At least one cooking instruction must be provided.
- Uploaded images must be JPG, PNG or WebP.
- Image files must not exceed 2 MB.

Validation messages are displayed when invalid information is entered.

## Routing

React Router is used to navigate between pages without refreshing
the entire application.

HashRouter is used to support navigation when the application is
deployed on GitHub Pages.

| Route | Access |
|---|---|
| / | Public |
| /recipes | Public |
| /recipes/:recipeId | Public recipes, with ownership checks for private recipes |
| /login | Public |
| /register | Public |
| /about | Public |
| /contact | Public |
| /privacy | Public |
| /myRecipes | Protected |
| /savedRecipes | Protected |
| /addRecipe | Protected |
| /editRecipe/:recipeId | Protected and owner restricted |

A page not found message is displayed when an invalid route is entered.

## Testing

Vitest and React Testing Library are used to test the application.

Run the following command to execute the tests.

```bash
npm test
```

The following tests have been implemented.

| Test | Expected behaviour |
|---|---|
| Recipe card rendering | Displays the correct recipe information |
| Empty form submission | Prevents submission and displays validation errors |
| Valid form submission | Submits correctly formatted recipe information |
| Protected routes | Redirects logged-out users to the login page |
| Successful data loading | Loads and stores recipe data correctly |
| Failed data loading | Displays an appropriate error state |
| Recipe deletion | Removes a recipe owned by the current user |
| Logout | Clears the current user and authentication token |
| Recipe publishing | Makes a private recipe visible in the public recipe list |
| Search and filtering | Displays recipes matching the selected criteria |

### Test Results

- Test files: 7
- Total tests: 10
- Passed: 10
- Failed: 0

Code quality can also be checked using:

```bash
npm run lint
```

## Responsive Design and Accessibility

The application uses CSS media queries, Flexbox and CSS Grid to
adjust the layout for different screen sizes.

Responsive layouts were checked using Chrome Developer Tools at
the following viewport sizes.

- Mobile: 375 x 812
- Laptop: 1280 x 800

Accessibility considerations include associated form labels,
alternative text for images, keyboard navigation, visible focus
indicators and accessible dialog controls.

Lighthouse accessibility assessments were performed using the
Mobile preset on the deployed website.

| Page | Accessibility score |
|---|---|
| Homepage | 96/100 |
| All Recipes | 96/100 |

A remaining colour contrast issue was identified during the
homepage assessment.

## Deployment

The application is deployed using GitHub Pages and GitHub Actions.

The deployment workflow is located in:

```text
.github/workflows/deploy.yml
```

Whenever changes are pushed to the main branch, GitHub Actions
installs the dependencies, runs the automated tests, builds the
application and deploys the successful build to GitHub Pages.

## Authentication and Storage Limitations

Good Food is a client-side coursework project and does not use a backend server or database.

A simulated authentication token is stored in sessionStorage tomaintain the login state when the page is refreshed. The token is removed when the user logs out.

I used sessionStorage because the login session only needs to be maintained within the current browser tab.

Browser storage can be accessed through JavaScript and may be exposed if a cross-site scripting (XSS) vulnerability exists.
Client-side authentication and ownership checks can also be manipulated and are unsuitable for protecting real user accounts.

Saved recipe IDs are stored in localStorage. User-created recipes and uploaded images are stored temporarily in the Zustand store and are lost when the application is refreshed.

Publishing a recipe makes it available within the current running application. Recipes are not synchronised across different browsersor devices.

The registration and contact forms are simulated. They do not
create real accounts or deliver messages.

## Screenshots

## Reflection

## AI Usage Declaration