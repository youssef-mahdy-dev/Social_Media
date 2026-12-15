# Social Media API

A REST API for a small social feed, written in TypeScript with Express and MongoDB. It covers accounts with email confirmation, JWT access and refresh tokens, profile and cover images stored on S3, posts with likes, and creating comments on a post.

The project is a portfolio piece and runs locally only. There is no deployment.

## Stack

- Node.js with TypeScript, compiled by tsc to dist
- Express 5
- MongoDB with Mongoose
- Zod for request validation
- JWT (jsonwebtoken) for access and refresh tokens
- bcrypt for password hashing
- Multer for file uploads, AWS S3 for storage with presigned URLs
- Nodemailer for confirmation and password reset emails
- Helmet, CORS and express-rate-limit

## Folder structure

    src/
      index.ts              entry point
      app.controller.ts     express app, global middleware, route mounting
      DB/                   connection, models, repositories
      Middlewares/          authentication, validation
      Modules/              Auth, User, post, comment
      utils/                email, events, multer, security, token, response, types, rate-limit

Each module follows the same split: controller (routes), service (logic), validation (schemas), and a dto file where one is used.

## Authentication

Requests carry the token in the Authorization header, with the role as the prefix:

    Authorization: USER <accessToken>
    Authorization: ADMIN <accessToken>

The prefix selects which signing secret is used. Access tokens are short lived; the refresh token is sent to POST /api/v1/auth/refresh-token and returns a new access token for the same session.

## Endpoints

Public routes need no token. Protected routes list the required role.

Auth, mounted at /api/v1/auth

- POST /signup, public
- POST /login, public, returns accessToken and refreshToken
- POST /refresh-token, protected, requires a refresh token
- PATCH /confirm-email, public, body email and otp
- POST /resend-confirm-otp, public, rate limited
- PATCH /forget-password, public, rate limited, sends a reset code by email
- PATCH /reset-password, public, rate limited, body email, otp, password, confirmPassword
- GET /test-auth, protected USER, development check that the token works

The three code routes share one limiter, five requests per fifteen minutes per IP.

User, mounted at /api/v1/user

- GET /profile, protected USER
- POST /logout, protected USER, body flag set to ONLY or ALL
- PATCH /profile-image, protected USER, multipart field attachments
- PATCH /cover-images, protected USER, multipart field attachments, up to five files

Post, mounted at /api/v1/post

- POST /, protected USER, body content or attachments, plus optional tags, availability and allowComments
- GET /, protected USER, query page and size
- PATCH /:postId/like, protected USER, query action set to LIKE or UNLIKE
- POST /:postId/comment, protected USER or ADMIN, body content

Other routes defined in app.controller.ts

- GET /, public, health greeting
- GET /uploads/presigned/*path, public, returns a presigned S3 URL
- GET /uploads/*path, public, streams a stored file
- DELETE /test-s3 and DELETE /test-s3/batch, development only, no authentication

## Running locally

1. Node.js 20 or newer.
2. Install dependencies: npm install
3. Create src/config/.env.dev. The folder is gitignored, so start from the .env.example file at the repo root and fill in real values.
4. Compile once with npx tsc, then run npm run dev. The dev script runs tsc --watch and node --watch dist/index.js together.
5. The server listens on PORT, 5000 by default.

## Not built yet

- Comments can be created but not read. There is no endpoint to list, edit or delete a comment.
- Post attachments are not wired. The create route has no upload middleware, so a post is text only today, even though the schema allows attachments.
- Comment attachments are unsupported: an image comment would reuse the post folder, and text-only posts have no folder id.
- No refresh token rotation. Refresh returns a new access token only.
- The global rate limiter in app.controller.ts is registered after the routers, so it does not apply today. Only the three auth code routes are limited.
- Login does not require a confirmed email yet.
- No friends or user search endpoints, although the user model has a friends field.
- No automated tests. Everything is checked manually in Postman.
- The test-s3 routes and /api/v1/auth/test-auth are development helpers and should be removed or protected before any public deployment.
