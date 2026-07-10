# Fly to Cart

A shop demo with a smooth fly-to-cart animation, plus a small Java backend for the cart itself.

## What's inside

```
fly-to-cart/
├── backend/          Java / Spring Boot cart API
│   ├── pom.xml
│   └── src/main/java/com/fieldsupply/cart/
│       ├── CartApplication.java       entry point
│       ├── Product.java               product model
│       ├── ProductCatalog.java        in-memory catalog (6 seeded products)
│       ├── CartItem.java              cart line item
│       ├── CartService.java           cart logic, thread-safe
│       ├── CartController.java        REST endpoints
│       ├── CartDtos.java              request/response shapes
│       └── NoSuchProductException.java
└── frontend/
    ├── FlyToCart.jsx              talks to the backend over fetch
    └── FlyToCartStandalone.jsx    no backend needed, local state only
```

Live preview: https://g3xnb7t3-3001.inc1.devtunnels.ms/

Use `FlyToCartStandalone.jsx` if you just want the animation in a project with no server.
Use `FlyToCart.jsx` if you want cart state to live on a real backend (survives refresh, shareable across devices, etc).

## Running the backend

Requires Java 17+ and Maven.

```
cd backend
mvn spring-boot:run
```

Starts on `http://localhost:8080`. Endpoints:

| Method | Path                        | Does |
|--------|-----------------------------|------|
| GET    | `/api/products`             | list the catalog |
| GET    | `/api/cart`                 | current cart contents + total |
| POST   | `/api/cart/items`           | add an item — body `{ "productId": "p1", "quantity": 1 }` |
| DELETE | `/api/cart/items/{id}`      | remove a product from the cart |
| DELETE | `/api/cart`                 | empty the cart |

The cart is a single in-memory cart shared by all requests — fine for a demo, not for multiple concurrent shoppers. For real multi-user carts, key `CartService`'s storage by a session or user id (e.g. read it from a header or Spring Security principal) instead of using one shared map.

## Running the frontend

Drop `FlyToCart.jsx` (or the standalone variant) into any React + Tailwind project that has `lucide-react` installed:

```
npm install lucide-react
```

This repo also includes a demo checkout UI that shows a card payment form and a success confirmation state. The checkout visuals are for demo purposes only; no real payment is processed.

If you're using the backend-connected version, update `API_BASE` at the top of the file if your backend isn't on `localhost:8080`, and make sure the backend is running before you load the page — it fetches the product list on mount.

## Screenshots

### Checkout form
![alt text](image-1.png)
![Checkout form](screenshots/checkout-form.png)

### Payment success state
![alt text](image.png)
![Payment success](screenshots/payment-success.png)

## How the animation works

No animation library required — it uses the browser's native Web Animations API (`element.animate()`). On "Add", the clicked product's icon is cloned into a fixed-position element and animated along an arced path (midpoint keyframe lifted upward, with rotation and scale-down) from the product card to the cart icon. When the animation finishes, the cart bumps and the count updates.

To reuse it elsewhere: keep a ref on anything you want to be a flight's start point and a ref on the cart icon (the end point), then call the same `startEl.getBoundingClientRect()` / `endEl.getBoundingClientRect()` pattern from `handleAdd`.
