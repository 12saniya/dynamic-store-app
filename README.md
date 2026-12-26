Dynamic Store App

A responsive and interactive online shopping application built using HTML, CSS, and JavaScript. The application fetches product details from the Fake Store API and allows users to search, filter, sort products, and manage their shopping cart.

Live Demo

https://12saniya.github.io/dynamic-store-app/

Project Overview

Dynamic Store App is a simple e-commerce web application that displays products from an external REST API. Users can browse products, search for specific items, filter products by category, sort products based on price, and add products to their shopping cart.

The application uses JavaScript async/await and Fetch API to retrieve product information. The shopping cart data is stored in the browser using localStorage.

Features

- Fetch products from Fake Store API.
- Display product images, names, and prices.
- Search products by name.
- Filter products using category buttons.
- Sort products by price (low to high and high to low).
- Add products to the shopping cart.
- Display the total number of cart items and price.
- Save cart information using localStorage.
- Display loading skeletons while fetching products.
- Show error messages with a retry option if products cannot be loaded.
- Responsive product grid layout.

Technologies Used

- HTML5
- CSS3
- JavaScript
- REST API
- Fetch API
- Async/Await
- localStorage
- GitHub Pages

API Used

Fake Store API

https://fakestoreapi.com/products

The application uses this API to fetch product details such as product name, image, category, and price.

Project Structure

dynamic-store-app/
│
├── index.html
├── style.css
├── README.md
│
├── js/
│   ├── api.js
│   └── app.js
│
└── screenshots/
    ├── app.png
    ├── search.png
    ├── cart.png
    └── note.txt

Screenshots

1. Homepage

Displays the Dynamic Store homepage with product images, product names, prices, search box, category buttons, and sorting options.

"Homepage Screenshot" (screenshots/app.png)

2. Search and Sorting

Shows the product search functionality and price sorting feature.

"Search and Sorting Screenshot" (screenshots/search.png)

3. Shopping Cart

Shows the shopping cart after adding products and displays the cart information.

"Shopping Cart Screenshot" (screenshots/cart.png)

How to Run the Project

1. Download or clone the repository.
2. Open the project folder.
3. Open index.html in a web browser.
4. Make sure you have an internet connection to fetch products from the API.

Deployment

The application is deployed using GitHub Pages.

Live Website: https://12saniya.github.io/dynamic-store-app/

Conclusion

The Dynamic Store App demonstrates the use of JavaScript, REST API integration, asynchronous programming, DOM manipulation, and localStorage. It provides a simple and user-friendly online shopping experience.
