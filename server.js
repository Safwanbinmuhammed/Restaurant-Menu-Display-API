// server.js

const express = require('express');
const app = express();
const port = 3000;

// --- Menu Item Data ---
const menu = [
    {
        "id": 1,
        "name": "Truffle Mushroom Risotto",
        "category": "Main Course",
        "price": 850,
        "isVegetarian": true,
        "description": "Creamy Arborio rice slow-cooked with assorted mushrooms and a hint of truffle oil."
    },
    {
        "id": 2,
        "name": "Spicy Chicken Wings",
        "category": "Appetizer",
        "price": 420,
        "isVegetarian": false,
        "description": "Crispy chicken wings tossed in our signature spicy buffalo sauce."
    },
    {
        "id": 3,
        "name": "Classic Caesar Salad",
        "category": "Appetizer",
        "price": 380,
        "isVegetarian": true,
        "description": "Fresh romaine, house-made croutons, parmesan, and a classic Caesar dressing."
    },
    {
        "id": 4,
        "name": "Seared Salmon with Asparagus",
        "category": "Main Course",
        "price": 1200,
        "isVegetarian": false,
        "description": "Pan-seared Atlantic salmon fillet served with roasted asparagus and lemon butter sauce."
    },
    {
        "id": 5,
        "name": "Decadent Chocolate Lava Cake",
        "category": "Dessert",
        "price": 480,
        "isVegetarian": true,
        "description": "Warm chocolate cake with a molten center, served with vanilla bean ice cream."
    },
    {
        "id": 6,
        "name": "Fresh Lime Soda",
        "category": "Beverage",
        "price": 150,
        "isVegetarian": true, // Beverages are typically vegetarian/vegan
        "description": "A refreshing blend of fresh lime juice, sugar, and soda water."
    },
    {
        "id": 7,
        "name": "Minestrone Soup",
        "category": "Appetizer",
        "price": 320,
        "isVegetarian": true,
        "description": "Traditional Italian vegetable soup with pasta and beans."
    },
    {
        "id": 8,
        "name": "Grilled Lamb Chops",
        "category": "Main Course",
        "price": 1550,
        "isVegetarian": false,
        "description": "Tender lamb chops marinated in herbs, grilled to perfection."
    }
];

// --- Server Configuration ---

// Serve static files from the 'public' directory
app.use(express.static('public'));

// Middleware to set common headers (CORS for easy testing, though not strictly needed here)
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET');
    res.setHeader('Content-Type', 'application/json');
    next();
});


// --- API Endpoints ---

// 1. GET /menu - Returns all menu items
app.get('/menu', (req, res) => {
    // Return the entire menu array
    res.status(200).json(menu);
});

// 2. GET /menu/vegetarian - Returns only vegetarian menu items
app.get('/menu/vegetarian', (req, res) => {
    // Filter the menu array where isVegetarian is true
    const vegetarianMenu = menu.filter(item => item.isVegetarian === true);
    res.status(200).json(vegetarianMenu);
});

// 3. GET /menu/categories - Returns all unique menu categories with item count
app.get('/menu/categories', (req, res) => {
    // Use reduce to group items by category and count them
    const categoryCounts = menu.reduce((acc, item) => {
        const categoryName = item.category;

        // Check if the category already exists in the accumulator object
        const existingCategory = acc.find(cat => cat.name === categoryName);

        if (existingCategory) {
            // If it exists, increment the count
            existingCategory.itemCount += 1;
        } else {
            // If it doesn't exist, push a new category object
            acc.push({
                name: categoryName,
                itemCount: 1
            });
        }
        return acc;
    }, []); // Start with an empty array for the accumulator

    // Wrap the array in the required JSON object structure
    res.status(200).json({ categories: categoryCounts });
});


// --- Server Start ---
app.listen(port, () => {
    console.log(`✅ Restaurant Menu API server running at http://localhost:${port}`);
    console.log(`Frontend available at http://localhost:${port}/index.html`);
});