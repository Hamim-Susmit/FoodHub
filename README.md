# FoodHub

React meal browsing and shopping cart learning project.

## Existing implementation
- Meal browsing components and cart modal.
- React context and reducer for cart quantities and totals.
- Firebase Firestore configuration in `src/database.js`.

## Local setup
Install a compatible Node.js version, then run `npm ci` and `npm start`. Run `npm run build` to check the production build. The project uses react-scripts 4; compatibility with current Node versions must be checked.

## Limitations
The Firebase configuration is client-side; verify project ownership, API restrictions and Firestore security rules before using it. Checkout, payment processing and deployment are not verified. Build and runtime tests have not yet been executed during restoration.
