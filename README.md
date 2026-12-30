# Good Food

Good Food website I have built is a recipe colllection website. 

## 1. Setup and installation instructions

Node.js and npm are required. On GitHub Actions, the project uses Node.js 24.

If you have git installed type the below commands in the terminal:
git clone https://github.com/lisarap/recipe-collection.git 
cd recipe-collection

Or if you are downloading the zip file you can, start a terminal in the folder containing `package.json` after extracting the ZIP file 

Use "npm ci" to install the dependencies.

## 2. Instructions for running the application

Run the below command to start the website locally.
npm run dev

Open the link displayed in the terminal. To build the website for deployment, run:
npm run build

To test the built website locally, run:
npm run preview

Demo login: Use `demo` as the username and `demo123` as the password. Other usernames can be used with the same demo password. Only the demo password works for now.

### Running the tests

Vitest run --environment jsdom is the test script found in `package.json`. 

The jsdom environment lets the tests use browser features such as forms and session storage. I have tested both successful and unsuccessful requests using a mocked Axios and interacted with components using the React Testing Library.

In the most recent run, all 10 tests in [src/testing] succeeded.

File name and what it checks :

RecipeCard.test.tsx - Recipe information and the link to the details page
RecipeForm.test.tsx - Empty form errors and valid submissions
ProtectedRoute.test.tsx - Redirecting signed-out users to Login
RecipeStore.test.ts - Loading the recipe data successfully 
RecipeActions.test.ts - Handling a failed request and deleting an owner's recipe 
AuthStore.test.ts - Clearing the username and token on logout 
Recipes.test.tsx - Publishing a recipe and combining search with category filters

`npm test` Command will run all the tests

## 3. List of implemented features

- 30 recipes in six categories can be seen without no account and logging in.
- See ingredients, cooking times, steps and search by name; and filter by category.
- Recipes can be saved and located under Kitchen -> Saved Recipes.
- Under Kitchen -> My Recipes user can add new recipes, edit, remove and publish their own recipes. The form verifies your information and allows you to attach a photo up to 2 MB.
- New recipes should be kept private until they are confirmed for publication. A recipe that has been published can still be edited or removed, but it is not allowed to be unpublished.
- Make use of the simulated registration, login, and logout processes. Signing in is necessary for personal pages. Browse on mobile or laptop, can also use the keyboard to browse on a laptop.

Original recipes is only for reading. You can remove your uploaded recipes and their images by refreshing the page. Bookmark IDs are stored under each account in `localStorage`. Anyone can reuse a username with the demo password, so the app shouldn't contain private information.

## 4. Screenshots of key pages

### Good Food Homepage
![Good Food homepage](screenshots/home.png)

### Recipe Search and Filters
![Recipe search and filters](screenshots/recipes.png)

### Fluffy Pancakes Recipe
![Fluffy Pancakes recipe](screenshots/pancakes.png)

### Saved Recipes
![Saved Recipes](screenshots/saved.png)

### Adding Cinnamon Toast
![Adding Cinnamon Toast](screenshots/add.png)

### Publishing a Recipe
![Confirming publication](screenshots/publish.png)

## 5. Explanation of the JSON data structure

Axios loads [public/data/recipes.json](public/data/recipes.json). It contains an array of 30 objects, one for each recipe.

Each recipe has a unique number (`id`), a `name`, a `category`, a short `description` and an `image` path. The `cookingTime` is a number in minutes. For example, Spaghetti Bolognese has ID 1, belongs to Dinner and takes 40 minutes.

The `ingredients` and `instructions` fields are arrays of strings. This lets the page display each ingredient separately and show the cooking steps in order.

Recipes added through the form stay in Zustand. The app uses `ownerId`, `isUserRecipe` and `isPublished` to decide who can manage them and where they appear. Adding a recipe doesn't change the JSON file.

## 6. Deployed application URL

https://lisarap.github.io/recipe-collection/

When the code is pushed to `main`, GitHub Actions runs the tests, builds the site and publishes it to GitHub Pages.


## 7. Reflection

I started this project as my coursework for the ACSD module. I chose this recipe website because I wanted to build something creative and colourful. So, I thought a recipe collection website would really suit me. At first, I wanted to build only a recipe collection website where people could browse recipes. But then I wanted to add some more interesting options, like letting users add their own recipes and share them with the community.

First, I had to read the coursework specification and identify the requirements. Also, another reason I chose a recipe collection website was that I thought it would be easy to implement all the CRUD operations, search, filtering and interactive features.

I created a Git repository, and then, step by step , as I completed different parts of the project, I committed my code. Also, when I initially started the project, I named it MyDish. Later, I thought Good Food would be a nice name, so I changed it. I was planning to add ten recipes at first, but then I felt like it wasn't enough, so I added another 20 AI-generated recipes.

The technologies I used in this project were React, TypeScript, Vite, Zustand, Axios, React Router and Vitest.

Some of the features I successfully implemented were CRUD functionality, the login and logout system, the ability to keep recipes private or publish them, search functionality and responsive layouts.

What I have learned from this project is that it is really essential to pay attention to every detail in the UI design and to have patience when resolving technical issues. I also had to learn some unfamiliar technologies, and I got some advice from my friends as well.


## 8. AI usage declaration

I used AI to explain React and how Zustand works and why I should use it, check errors in the code, to prepare recipe data, fix some issues in the tests I have created and help with deployent. I also used it to help me shape up this README file. 
