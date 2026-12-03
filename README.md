
## Project Overview

Creator Gear Store is a modern e-commerce frontend designed for content creators and people who work with photography, videography, streaming, and digital content production.

The store brings creator equipment and accessories into one organized shopping experience. Visitors can explore the store, browse products, open product details, save items to a wishlist, manage their shopping cart, and continue through the checkout flow.

The project is built as a frontend portfolio application. It focuses on the user interface, page structure, reusable React components, product presentation, and the main interactions of an online store.

-------------------------------------------------------------------------------------------------

## Technology Stack

 Next.js => Main application framework and page structure 
 React => Building reusable interface components 
 JavaScript => Application logic and interactive behavior 
 CSS => Layout, styling, and responsive design 

-------------------------------------------------------------------------------------------------

## Main Features  =>

### Product Browsing

The shop section presents the product collection in an organized layout. Product cards provide a reusable way to display products across the store.

### Product Details

Each product has a dedicated details view where visitors can explore information about the selected item.

### Shopping Cart

The cart section brings selected products together so visitors can review their shopping selection before checkout.

### Wishlist

The wishlist provides a dedicated place for products saved by visitors for later.

### Checkout Flow

The checkout page represents the order completion stage of the shopping experience.

### Order Success

The order success page provides a separate screen for the completed order stage.

### Contact

The contact page provides a dedicated area for visitors who want to contact the store.

### Shared Interface Components

The application includes shared header and footer components to keep the main site structure consistent across pages. It also includes reusable product cards, an icon component, and a scroll to top component.

-------------------------------------------------------------------------------------------------

## Application Pages

 HomePage => Main landing page and introduction to the store 
 ShopPage => Product browsing and store collection 
 ProductDetailsPage => Details view for a selected product 
 WishlistPage => Saved products 
 CartPage => Selected products in the shopping cart 
 CheckoutPage => Checkout stage 
 OrdersSuccessPage => Order success screen 
 ContactPage => Store contact page 

-------------------------------------------------------------------------------------------------

## Project Structure

The project is organized into an application directory, reusable components, product data, and public image assets.

 `app/` => Next.js application directory and route structure 
 `components/` => Page components and shared interface components 
 `data/` => Local application data 
 `data/products.js` => Product data used by the store 
 `public/images/` => Images and visual assets used in the interface 
 `package.json` => Project scripts and package dependencies 
 `package-lock.json` => Locked dependency versions 
 `next.config.mjs` => Next.js configuration 
 `jsconfig.json` => JavaScript project configuration 
 `biome.json` => Biome configuration 
 `.gitignore` => Files and folders excluded from Git 

-------------------------------------------------------------------------------------------------

## Components

 `Header.js` => Shared site header and navigation 
 `Footer.js` => Shared site footer 
 `HomePage.js` => Home page content 
 `ShopPage.js` => Shop page content 
 `ProductCard.js` => Reusable product display component 
 `ProductDetailsPage.js` => Product details content 
 `CartPage.js` => Shopping cart content 
 `CartProvider.js` => Shared cart state provider 
 `CheckoutPage.js` => Checkout page content 
 `OrdersSuccessPage.js` => Order success content 
 `WishlistPage.js` => Wishlist page content 
 `ContactPage.js` => Contact page content 
 `Icon.js` => Shared icon component 
 `ScrollToTop.js` => Scroll to top utility component 

The component structure keeps major page sections separate and makes shared interface elements reusable. 
The exact component properties and internal logic are defined in their respective source files.

-------------------------------------------------------------------------------------------------

## Product Data

Product information is kept separately in `data/products.js`. This keeps the product collection organized and separates the data from the components responsible for displaying it.
The shop and product related components can use this data to present product information throughout the application.

## Cart State Management

The project includes `CartProvider.js` as a dedicated provider for cart state. This provides a central place for the cart functionality to be shared across the components that need it.

The exact state structure and available cart actions are implemented in the provider source file.

## Styling and Responsive Layout

The user interface is styled with standard CSS. Styling is kept separate from the React component structure, making the visual presentation easier to maintain and adjust.

The layout is intended to support a clear shopping experience across different screen sizes. Responsive behavior is controlled by the project's CSS rules.

-------------------------------------------------------------------------------------------------

## Running the Project =>

### Requirements

Node.js and npm must be installed before running the application.

### Install Dependencies

Run the following command from the project directory => npm install

### Start the Development Server

Run the development command => npm run dev


Open the local development address shown in the terminal. The default Next.js address is usually `http://localhost:3000`.

The available project commands are defined in `package.json`.

-------------------------------------------------------------------------------------------------

## Project Scope

Creator Gear Store is a frontend project built to demonstrate an e-commerce user interface and its main shopping flow.

The documented project structure includes the Next.js application directory, React components, local product data, and public image assets. Backend services, database storage, user authentication, and live payment processing are not assumed as part of the project.

## Future Development

The project can be extended with a backend API, persistent cart and wishlist storage, user accounts, secure payment integration, order history, product search, filtering, sorting, accessibility improvements, and automated tests.

These are possible future enhancements and are not presented as existing features.

## Project Status

Creator Gear Store is a completed frontend portfolio project built with Next.js, React, JavaScript, and standard CSS.

It demonstrates a structured multi-page storefront with dedicated shopping pages, reusable components, separate product data, and public image assets.

------------------------------------------------------------------------

## License

This project is developed as a personal portfolio project for
educational and professional demonstration purposes.