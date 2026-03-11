# Zomato Clone - Full Stack Django + React

A full-featured food delivery platform clone built with Django REST Framework (backend) and React (frontend), featuring role-based authentication, restaurant management, order tracking, and real-time notifications.

## Tech Stack

**Backend:** Django 5.1, Django REST Framework, SimpleJWT, drf-spectacular, SQLite  
**Frontend:** React 19 (Vite), React Router, Axios, React Toastify, React Icons

## Project Structure

```
├── backend/                  # Django backend
│   ├── zomato_backend/       # Project settings & URLs
│   ├── users/                # User auth, profiles, permissions
│   ├── restaurants/          # Restaurant & menu management
│   ├── orders/               # Order placement & tracking
│   ├── notifications/        # User notifications
│   └── requirements.txt
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── api/              # Axios instance with JWT interceptors
│   │   ├── context/          # Auth & Notification contexts
│   │   ├── components/       # Navbar, ProtectedRoute, RestaurantCard
│   │   └── pages/            # All page components
│   │       ├── customer/     # Customer dashboard, orders
│   │       ├── vendor/       # Vendor restaurant & menu management
│   │       ├── delivery/     # Delivery partner dashboard
│   │       └── admin/        # Admin management panels
│   └── package.json
└── README.md
```

## Quick Start

### 1. Backend Setup

```bash
cd backend

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Load dummy data (creates users, restaurants, menus, orders)
python manage.py load_dummy_data

# Start the server
python manage.py runserver
```

Backend runs at: http://localhost:8000

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend runs at: http://localhost:5173

## API Documentation

Once the backend is running:

- **Swagger UI:** http://localhost:8000/api/docs/
- **ReDoc:** http://localhost:8000/api/redoc/
- **OpenAPI Schema:** http://localhost:8000/api/schema/
- **Django Admin:** http://localhost:8000/admin/

## Login Credentials (Dummy Data)

| Role | Username | Password |
|------|----------|----------|
| **Admin** | `admin` | `admin123456` |
| **Vendor** | `vendor_spice` | `vendor123456` |
| **Vendor** | `vendor_pizza` | `vendor123456` |
| **Vendor** | `vendor_dragon` | `vendor123456` |
| **Vendor** | `vendor_burger` | `vendor123456` |
| **Vendor** | `vendor_sushi` | `vendor123456` |
| **Delivery** | `delivery_ravi` | `delivery123456` |
| **Delivery** | `delivery_amit` | `delivery123456` |
| **Delivery** | `delivery_suresh` | `delivery123456` |
| **Customer** | `customer_alice` | `customer123456` |
| **Customer** | `customer_bob` | `customer123456` |
| **Customer** | `customer_priya` | `customer123456` |

## Features

### Authentication & Authorization
- JWT-based authentication with token refresh
- Role-based access control (Customer, Vendor, Delivery Partner, Admin)
- Registration with role-specific profile creation
- Protected routes on both backend and frontend

### Customer Features
- Browse and search restaurants by name, cuisine, rating
- Filter by cuisine type, delivery fee, delivery time
- View restaurant menus organized by categories
- Add items to cart and place orders
- Track order status with timeline view
- Cancel orders (when status is "placed")
- View order history
- Receive notifications on order status changes

### Vendor Features
- Create and manage restaurant profile
- Manage menu categories and items (CRUD)
- Toggle item availability and mark bestsellers
- View incoming orders with real-time refresh
- Update order status (Confirm → Preparing → Ready for Pickup)
- Dashboard with order stats and revenue

### Delivery Partner Features
- Toggle availability (Online/Offline)
- View available orders ready for pickup
- Accept delivery orders
- Update delivery status (Picked Up → On The Way → Delivered)
- Dashboard with active deliveries and earnings

### Admin Features
- Overview dashboard with platform statistics
- Manage all users with search and filtering
- Approve/reject vendor accounts
- Approve/reject delivery partner accounts
- View all orders with advanced filtering
- Access Django admin panel

### Notifications
- Real-time notification polling (30-second intervals)
- Order status change notifications for all parties
- Unread count badge in navigation
- Mark individual or all notifications as read
- Notification types: order updates, delivery assignment, account approval

## API Endpoints

### Auth (`/api/auth/`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/register/` | Register new user |
| POST | `/login/` | Login and get JWT tokens |
| POST | `/token/refresh/` | Refresh JWT access token |
| GET/PUT | `/profile/` | Get/update current user profile |
| GET | `/users/` | List all users (admin) |
| GET | `/vendors/` | List all vendors (admin) |
| POST | `/vendors/{id}/approve/` | Approve vendor (admin) |
| GET | `/delivery-partners/` | List delivery partners (admin) |
| POST | `/delivery-partners/{id}/approve/` | Approve delivery partner (admin) |

### Restaurants (`/api/restaurants/`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | List restaurants (public) |
| GET | `/featured/` | Featured restaurants (public) |
| GET | `/{id}/` | Restaurant detail (public) |
| GET/POST/PUT | `/vendor/my-restaurant/` | Manage own restaurant (vendor) |
| GET/POST | `/vendor/categories/` | Manage categories (vendor) |
| PUT/DELETE | `/vendor/categories/{id}/` | Category detail (vendor) |
| GET/POST | `/vendor/menu-items/` | Manage menu items (vendor) |
| PUT/DELETE | `/vendor/menu-items/{id}/` | Item detail (vendor) |

### Orders (`/api/orders/`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/place/` | Place new order (customer) |
| GET | `/my-orders/` | List customer's orders |
| GET | `/my-orders/{id}/` | Order detail (customer) |
| POST | `/{id}/cancel/` | Cancel order (customer) |
| GET | `/vendor/` | Vendor's orders |
| PUT | `/vendor/{id}/update-status/` | Update order status (vendor) |
| GET | `/delivery/available/` | Available/assigned orders (delivery) |
| POST | `/delivery/{id}/accept/` | Accept delivery (delivery) |
| PUT | `/delivery/{id}/update-status/` | Update delivery status |
| GET | `/admin/all/` | All orders (admin) |

### Notifications (`/api/notifications/`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | List notifications |
| PUT | `/{id}/read/` | Mark as read |
| POST | `/mark-all-read/` | Mark all as read |
| GET | `/unread-count/` | Unread count |

## Dummy Data

The `load_dummy_data` management command creates:
- **12 users**: 1 admin, 5 vendors, 3 delivery partners, 3 customers
- **5 restaurants**: Spice Garden (Indian), Pizza Paradise (Italian), Dragon Wok (Chinese), Burger Barn (Fast Food), Sushi Zen (Japanese)
- **60+ menu items** organized in categories with prices, descriptions, veg/non-veg flags
- **5 sample orders** in various statuses (delivered, on_the_way, preparing, placed, cancelled)
- **Welcome notifications** for all users

To reload dummy data:
```bash
cd backend
python manage.py load_dummy_data
```
