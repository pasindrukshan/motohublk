# MotoHub LK

A responsive front-end website for a motor spare parts business in Sri Lanka, covering **cars, motorcycles and three-wheelers**. Built with plain HTML, CSS and JavaScript, with no frameworks.

## Live Demo

**(https://peaceful-maamoul-6f2755.netlify.app)**

## Screenshots

![Home page](<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/2fef4050-08cf-45d6-b36c-c0cd2afe2a02" />)
![Shop page](<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/525499e8-d3aa-41a1-b34a-d6e9dc5c7586" />)

## Features

- **Hero slideshow** with a vehicle finder for cars, motorcycles and three-wheelers
- **Shop page** with search, category filters and sorting
- **Product detail pages** for each part
- **Shopping cart** with quantity controls, line totals and an order summary. The cart is saved in the browser with `localStorage`, so items stay after a refresh
- **Request a Part** form for parts that aren't in the catalogue
- **About and Contact pages**
- **Fully responsive** layout for phones, tablets and desktops, including a mobile menu
- **Consistent design** built with CSS variables for colours and spacing

## Built With

- HTML5
- CSS3 (custom properties, Flexbox, Grid, media queries)
- Vanilla JavaScript (DOM manipulation, `localStorage`)

## Project Structure

    motohublk/
    ├── index.html
    ├── shop.html
    ├── product.html
    ├── cart.html
    ├── request.html
    ├── about.html
    ├── contact.html
    ├── style.css
    ├── script.js
    └── images/

## Run It Locally

1. Download or clone this repository.
2. Open `index.html` in your browser.

No build step or installation is needed. If you use VS Code, the **Live Server** extension also works well.

## Notes

This is a **front-end demo**. The product catalogue is sample data, and checkout, the contact form and the request forms do not send anything to a server yet.

## Roadmap

- [ ] Backend and database for real products
- [ ] Working checkout and order confirmation
- [ ] Form submissions sent to email or a database
- [ ] Optimised images for faster loading

## Author
**Pasindu Rukshan**
- LinkedIn: [Pasindu Rukshan](https://www.linkedin.com/in/pasindu-rukshan-a73214370)
