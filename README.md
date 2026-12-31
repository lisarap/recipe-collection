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
For my ACSD assignment, I decided to create a recipe collection website because I wanted to build something creative and colourful. Additionally, I thought that implementing CRUD operations, searching, and filtering on a recipe website would be easy for me.

MyDish was my original name for the website, but later the Good Food name suddenly came into my mind and seemed to be very unique. I added twenty more recipes after adding ten in the beginning. I eventually made the decision to allow users to upload their own recipes and chose whether to publish or keep them secret. I think that feature made the GoodFood Website more interesting. Initially, I simply wanted people to browse recipes.

During development, I became confused by the fact that, while using the same laptop, I was unable to view the recipe that I published using Safari when I went to the website from Chrome. I learned how client side storage functions and why the data was not transferred between browsers after investigating it. While I'm working on this I also got a better understanding of how different types of browser storage work. For example, I used sessionStorage to keep users logged in even after refreshing the page. While learning about this, I found out that storing authentication tokens this way also has some security risks, as they can be accessed through JavaScript during an XSS attack.

Something I really enjoyed about this project was designing the website in Canva, experimenting with different layouts and recreating the design using React. I also learnt how to reuse components without writing the same code again and again and how to manage data across different pages using Zustand.

Since in the coursework they haven't asked us to build a real backend, I implemented a simulated login system using a username and a demo password to demonstrate how authentication works in here but if I had to develop this website further, I'd like to include a proper login system and a database. So the users are able to access their own recipes even after a refresh and it will give them the ability to view their own recipes from different devices.
Because some of the technologies were new to me, I used AI (only Chatgpt was used)  to understand certain concepts, such as how Zustand works. I also used it to prepare the recipe data, help with resolve coding errors I came across during testing and deployment, as well as to shape up my README file.

Overall, I learnt a lot while working on this project. One thing I realised is that no error is too small to ignore when it comes to coding. Even the smallest mistake can cause problems later on, so it's always better to fix it first when you notice it and move on. I also realised that sometimes a simple conversation with a friend can help solve an issue much faster than relying on AI for everything. Looking back at where I started, I'm quite happy with how Good Food turned out and how much I learnt along the way.


## 8. AI usage declaration

I used AI (ChatGPT) to explain React and how Zustand works and why I should use it, check errors in the code, to prepare recipe data, fix some issues in the tests I have created and help with deployent. I also used it to help me shape up this README file. 
