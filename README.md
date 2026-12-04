# E-Pharmacy

E-Pharmacy is an online pharmacy frontend for finding medicines, browsing pharmacies, and placing orders. The application is built with Next.js and retrieves data from a separate backend API.

## Features

- **Home page:** promotional sections, pharmacies, and customer reviews.
- **Medicine catalog:** search by name, category filtering, and pagination. Up to 12 products are requested per page on screens at least 1440 px wide, and up to 9 on smaller screens.
- **Product page:** photo, price, supplier, description, and reviews. Users can select a quantity and add the product to the cart.
- **Pharmacies:** a list of pharmacies with addresses, contact details, ratings, and status.
- **Account:** registration, login, and logout. Forms validate input; login and registration are available both on separate pages and in modal windows.
- **Cart:** add and remove products, change quantities, calculate the total, and display an empty-cart state.
- **Checkout:** contact information, delivery address, and payment method selection — cash on delivery or bank payment. The form submits the order to the backend.
- **Responsive interface:** mobile, tablet, and desktop layouts, a mobile menu, loading and error states, and operation notifications.

Adding a product requires authentication: guests are shown a login form. Guests who navigate directly to the cart are redirected to the registration page.

## Technologies

| Technology | Purpose |
| --- | --- |
| Next.js 16, React 19, TypeScript | Application, routing, and user interface |
| CSS Modules | Component styling and responsive layouts |
| TanStack Query | Data fetching, caching, and updates |
| Axios | HTTP requests to the API |
| Zustand | Authentication and modal state |
| Formik and Yup | Forms and validation |
| React Hot Toast | Notifications |
| React Paginate | Catalog pagination |
| date-fns | Review date formatting |

## Running locally

### Requirements

- Node.js **20.9 or later** and npm.
- A running backend compatible with the application's API. The backend is separate from this frontend and must be accessible to the Next.js server for the catalog, account, cart, and reviews to work.

### Installation and configuration

1. Clone the repository and enter its directory:

   ```bash
   git clone https://github.com/Yevhen-Polyakov/E-Pharmacy-Frontend.git
   cd E-Pharmacy-Frontend
   ```

2. Install dependencies:

   ```bash
   npm ci
   ```

3. Create a `.env.local` file in the project root:

   ```env
   NEXT_PUBLIC_BASE_URL=http://localhost:5000
   ```

   Replace the value with the address of the running backend **without a trailing `/api`**: the application adds `/api` automatically. Port `5000` is an example — use the port of your backend.

   If the variable is not set, `http://localhost:3000` is used. When the frontend runs on the same default port, this points to Next.js itself rather than the separate backend, so the backend address must be configured explicitly. Do not put secrets in variables prefixed with `NEXT_PUBLIC_` or publish local `.env` files.

4. Start the application:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Commands

```bash
npm run dev    # start the development server
npm run build  # create a production build
npm run start  # start the built application
npm run lint   # run ESLint
```

Run `npm run build` before `npm run start`. The project currently has no separate test script.

## Pages

| Route | Description |
| --- | --- |
| `/` | Home page |
| `/medicine` | Medicine catalog |
| `/medicine/[id]` | Product information and reviews |
| `/medicine-store` | Pharmacy list |
| `/register` | Registration |
| `/login` | Login |
| `/cart` | Cart and checkout; authentication required |

The reviews tab on the product page displays customer reviews retrieved from the shared reviews endpoint.

## How it works

The browser sends requests to the Next.js application's `/api` routes. Route Handlers in `app/api` forward requests to the backend at `NEXT_PUBLIC_BASE_URL` and pass session cookies for protected operations. Server components can also fetch data directly from the backend through `lib/serverApi.ts`; product and cart data are passed to client components through TanStack Query.

When the application loads, it checks the session and loads the user's profile. On a `401` response, the client attempts to refresh the session and retry the request. Protection of `/cart` and cookie updates when navigating to this route are implemented in `proxy.ts`.

Main proxy routes:

| Route | Method | Purpose |
| --- | --- | --- |
| `/api/products` | GET | Catalog: `search`, `category`, `page`, `perPage` |
| `/api/products/[id]` | GET | Product details |
| `/api/stores/nearest` | GET | Pharmacy list |
| `/api/customer-reviews` | GET | Customer reviews |
| `/api/user/register`, `/api/user/login`, `/api/user/logout` | POST | Registration, login, and logout |
| `/api/user/me` | GET | Current user details |
| `/api/user/refresh` | GET | Check and, if necessary, refresh the session through the backend |
| `/api/cart` | GET | Cart contents |
| `/api/cart/addProduct` | POST | Add a product |
| `/api/cart/update` | PATCH | Update a quantity |
| `/api/cart/[orderProductId]` | DELETE | Remove a product |
| `/api/cart/checkout` | POST | Place an order |

For authentication to work correctly, the backend must support session cookies and the corresponding API routes.

## Project structure

```text
app/
  (auth routes)/       Login and registration pages
  (private routes)/    Protected pages, including the cart
  (public routes)/     Catalog, product page, and pharmacy list
  api/                 Next.js Route Handlers for backend communication
  components/          UI components and providers
  layout.tsx           Shared application layout
  page.tsx             Home page
lib/
  api.ts               Axios client and session refresh
  clientApi.ts         Client-side API functions
  serverApi.ts         Server-side API functions
  store/               Zustand stores
public/                Images and SVG sprite
types/                 Shared TypeScript types
proxy.ts               Cart protection and cookie handling
```

## Troubleshooting

1. Make sure the backend is running and `NEXT_PUBLIC_BASE_URL` points to its address, not the frontend.
2. Restart the development server after changing `.env.local`.
3. If you have problems with the cart, check that the user is logged in and the backend is accessible. Error messages appear in the interface; request details are available in the browser developer tools and server logs.
