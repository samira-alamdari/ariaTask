Product Management App

This is a simple product management application built with Next.js (App Router) and Redux Toolkit Query.
It uses JSON Server as a mock backend.

Technologies Used

Next.js

React

Redux Toolkit

RTK Query

JSON Server

Tailwind CSS

Installation

Install project dependencies:

npm install

Running the Backend

This project uses JSON Server as the backend API.

Run JSON Server on port 4000:

npx json-server --watch db.json --port 4000


The backend will be available at:

http://localhost:4000

Running the Frontend

Start the Next.js development server:

npm run dev


Open the app in your browser:

http://localhost:3000

Features

View product list

Search products by title

Filter products by category

View product details

Add new product with validation

Edit existing product

Data persistence using JSON Server

Automatic UI updates using RTK Query cache invalidation

Notes
Backend must be running before the frontend
Product data is stored in db.json