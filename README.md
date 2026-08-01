# URL Shortener API

A simple RESTful URL Shortener API built with Node.js, Express.js, and SQLite.

## Features

- Shorten long URLs
- Redirect using short URL
- Store URLs in SQLite database
- Get all stored URLs
- Get API statistics
- Delete shortened URLs
- URL validation
- Layered Architecture (Controller, Service, Repository)

## Technologies

- Node.js
- Express.js
- SQLite
- JavaScript
- Postman

## Project Structure

```
url-shortener
│
├── controllers
├── services
├── repositories
├── routes
├── database
├── app.js
└── package.json
```

## API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /shorten | Create short URL |
| GET | /:code | Redirect to original URL |
| GET | /urls | Get all URLs |
| GET | /stats | Get statistics |
| DELETE | /:code | Delete URL |
| GET | /health | Health check |

## Installation

```bash
npm install
```

```bash
node app.js
```

Server:

```
http://localhost:3000
```