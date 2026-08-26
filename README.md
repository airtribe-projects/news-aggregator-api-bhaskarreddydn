[![Open in Visual Studio Code](https://classroom.github.com/assets/open-in-vscode-2e0aaae1b6195c2367325f4f02e2d04e9abb55f0b24a779b69b11b9e10269abc.svg)](https://classroom.github.com/online_ide?assignment_repo_id=24320343&assignment_repo_type=AssignmentRepo)

# News Aggregator API

A RESTful API for a personalized news aggregator built with Node.js, Express.js, bcrypt, and JWT. This project demonstrates backend engineering concepts including user authentication, preferences management, external API integration (GNews API), and a loosely-coupled MVC (Model-View-Controller) architecture.

## Architecture

The project is structured into clear, separated layers:
- **Routes**: Defines API endpoints (`/users`, `/news`) and attaches middleware.
- **Controllers**: Handles request/response logic.
- **Services**: Contains core business logic.
- **Models**: Manages the data layer (uses an in-memory data store for users).

## Installation Instructions

1. **Clone the repository** (if not already cloned)
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Environment Setup**:
   Ensure you have a `.env` file in the root directory with the following variables:
   ```env
   PORT=3000
   JWT_SECRET=your_super_secret_key_here
   GNEWS_API_KEY=your_gnews_api_key_here
   ```
4. **Run Tests**:
   To execute the test suite:
   ```bash
   npm run test
   ```
5. **Start the Server**:
   ```bash
   node app.js
   ```

## API Endpoints Documentation

### Authentication & Users

#### 1. Register User
- **URL:** `POST /users/signup`
- **Body:**
  ```json
  {
      "name": "Clark Kent",
      "email": "clark@superman.com",
      "password": "strongpassword",
      "preferences": ["movies", "comics"]
  }
  ```
- **Response:** `200 OK`
  ```json
  {
      "message": "User registered successfully",
      "user": {
          "name": "Clark Kent",
          "email": "clark@superman.com"
      }
  }
  ```

#### 2. Login User
- **URL:** `POST /users/login`
- **Body:**
  ```json
  {
      "email": "clark@superman.com",
      "password": "strongpassword"
  }
  ```
- **Response:** `200 OK`
  ```json
  {
      "token": "eyJhbGciOiJIUzI1NiIsInR..."
  }
  ```

### User Preferences (Protected Routes)

*(Note: All protected routes require the `Authorization` header: `Bearer <token>`)*

#### 3. Get Preferences
- **URL:** `GET /users/preferences`
- **Headers:** `Authorization: Bearer <token>`
- **Response:** `200 OK`
  ```json
  {
      "preferences": ["movies", "comics"]
  }
  ```

#### 4. Update Preferences
- **URL:** `PUT /users/preferences`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
  ```json
  {
      "preferences": ["technology", "science"]
  }
  ```
- **Response:** `200 OK`
  ```json
  {
      "preferences": ["technology", "science"]
  }
  ```

### News (Protected Routes)

#### 5. Fetch Personalized News
- **URL:** `GET /news`
- **Headers:** `Authorization: Bearer <token>`
- **Description:** Fetches news articles from GNews API based on the authenticated user's preferences.
- **Response:** `200 OK`
  ```json
  {
      "news": [
          {
              "title": "Article Title",
              "description": "Article description...",
              "url": "https://example.com/article",
              ...
          }
      ]
  }
  ```
