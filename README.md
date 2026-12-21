# FoodHub

React meal browsing and shopping cart learning project.

## Existing implementation
- Meal browsing components and cart modal.
- React context and reducer for cart quantities and totals.
- Firebase Firestore configuration in `src/database.js`.

## Local setup
Install a compatible Node.js version, then run `npm ci --legacy-peer-deps` and `npm start`. Run `npm run build` to check the production build. The project uses react-scripts 4; compatibility with current Node versions must be checked.

## Limitations
The Firebase configuration is client-side; verify project ownership, API restrictions and Firestore security rules before using it. Order submits the cart to the Food collection. The modal locks while saving, shows the document reference on success and preserves the cart on failure. This records an order only. It does not charge a payment or confirm delivery. Test with a development Firebase project. Run `npm test -- --watchAll=false` for mocked checkout and cart tests. CI uses Node 22 with NODE_OPTIONS=--openssl-legacy-provider for react-scripts 4.
