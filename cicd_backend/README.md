# Forum Application - Spring Boot Backend

A modern forum application built with Spring Boot 3, featuring JWT authentication, MySQL database, and RESTful APIs.

## Features

- **User Management**: Registration, login, and profile management
- **Post System**: Create, read, update, and delete posts
- **Reply System**: Comment on posts with threaded discussions
- **Voting System**: Upvote/downvote posts with duplicate prevention
- **Category System**: Organize posts by topics with user preferences
- **JWT Authentication**: Secure API endpoints with JSON Web Tokens
- **RESTful APIs**: Clean and well-documented REST endpoints

## Technology Stack

- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Security** with JWT
- **Spring Data JPA** with Hibernate
- **MySQL 8.0**
- **Maven** for dependency management
- **Lombok** for reducing boilerplate code

## Prerequisites

- Java 17 or higher
- Maven 3.6 or higher
- MySQL 8.0 or higher

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd forum-app
   ```

2. **Create MySQL Database**
   ```sql
   CREATE DATABASE forumdb;
   ```

3. **Update Database Configuration**
   Edit `src/main/resources/application.properties` if needed:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/forumdb
   spring.datasource.username=root
   spring.datasource.password=root
   ```

4. **Build and Run**
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

The application will start on `http://localhost:8080`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get JWT token

### Users
- `GET /api/users/{id}/topics` - Get user's selected topics
- `POST /api/users/{id}/topics` - Update user's topics

### Posts
- `POST /api/posts` - Create a new post (requires authentication)
- `GET /api/posts/feed/{userId}` - Get personalized feed
- `GET /api/posts/trending` - Get trending posts
- `GET /api/posts/category/{categoryId}` - Get posts by category
- `GET /api/posts/{id}` - Get single post
- `DELETE /api/posts/{id}` - Delete post (author only)

### Replies
- `POST /api/posts/{id}/replies` - Add reply to post (requires authentication)
- `GET /api/posts/{id}/replies` - Get all replies for a post

### Votes
- `POST /api/posts/{id}/vote` - Vote on a post (requires authentication)

### Categories
- `GET /api/categories` - Get all available categories

## Database Schema

The application automatically creates the following tables:
- `users` - User accounts and profiles
- `categories` - Topic categories
- `posts` - Forum posts
- `replies` - Post replies/comments
- `votes` - Post votes (upvote/downvote)
- `user_categories` - Many-to-many relationship between users and categories

## Security

- JWT-based authentication
- Password encryption using BCrypt
- CORS enabled for cross-origin requests
- Role-based access control (USER, ADMIN)

## Sample API Usage

### Register a new user
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Create a post (with JWT token)
```bash
curl -X POST http://localhost:8080/api/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "My First Post",
    "content": "This is the content of my first post!",
    "category": "Tech"
  }'
```

## Development

The application uses Spring Boot's auto-configuration and will automatically:
- Create database tables on startup
- Pre-populate categories
- Configure security settings
- Set up JPA repositories

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
