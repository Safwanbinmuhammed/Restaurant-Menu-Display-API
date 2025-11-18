🍽️ The Culinary Corner - Restaurant Menu Display API

1. About the Restaurant

The Culinary Corner is an upscale bistro offering modern, globally-inspired food. We use fresh, seasonal Indian ingredients to create rich dishes for all diets.

2. Project Description

This project is a simple API for displaying a restaurant menu. It is built with Node.js/Express and includes an HTML/JavaScript page to view the data.

Technologies Used:

Backend: Node.js, Express.js

Frontend: HTML5, CSS3, Vanilla JS (fetch() API)

3. Menu Categories Available

Appetizer

Main Course

Dessert

Beverage

4. Project Structure

The project directory is structured as follows (note that node_modules is excluded by .gitignore):

restaurant-menu-api/
├── public/
│   └── index.html      # Frontend web page
├── server.js           # Express API and logic
├── package.json
└── README.md

5. API Documentation

he Restaurant Menu API is accessible via Port 3000 and uses three simple GET endpoints to retrieve data. The primary endpoint, /menu, returns the complete list of all dishes. To filter the menu, the /menu/vegetarian endpoint returns only items marked as vegetarian. For analysis, the /menu/categories endpoint provides a summary, listing all unique menu categories and a count of how many items belong to each one.

6. Installation & Setup Instructions

Follow these steps to run the app:

Clone the project:

git clone [https://github.com/Safwanbinmuhammed/Restaurant-Menu-Display-API.git]

Go to the directory:

cd restaurant-menu-api

Install dependencies (Express):

npm install

Start the server:

node server.js

View the Menu:

Web Page: http://localhost:3000/index.html

API Link: http://localhost:3000/menu

7. Key Features

Three API endpoints (/menu, /menu/vegetarian, /menu/categories).

Dynamic frontend display using the JavaScript fetch() API.

Prices displayed in Indian Rupees (₹).

Uses filter and reduce for backend data logic.

8. GitHub Repository Link

[https://github.com/Safwanbinmuhammed/Restaurant-Menu-Display-API.git]

9. Author Information

[Safwan M]