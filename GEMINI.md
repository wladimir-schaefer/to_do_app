# Project Purpose
This project is a small, beginner-friendly fullstack application built for a job interview.
The goal is clarity, correctness, and learnability — not advanced or enterprise patterns.

# Tech Stack
Frontend:
- React (Vite)
- Basic CSS (no complex UI frameworks)

Backend:
- Node.js
- Express
- REST API

Database:
- PostgreSQL (with Prisma)

Authentication:
- Email + password
- Password hashing (bcrypt)
- JWT-based authentication

# Development Principles
- Keep the code simple and readable
- Prefer explicit code over abstractions
- Avoid unnecessary dependencies
- One feature at a time
- No premature optimization

# AI Behavior Guidelines
When generating code:
1. Explain the approach before writing code
2. Generate only the code requested
3. Do not scaffold the entire app unless explicitly asked
4. Use clear variable and function names
5. Add comments where logic might not be obvious
6. If something is complex, suggest a simpler alternative

# Architecture Rules
- Monorepo with `client` and `server` folders
- Backend handles all authentication logic
- Frontend never stores passwords
- JWT is sent via Authorization header

# Error Handling
- Always explain errors in plain English
- Suggest how to debug them
- Prefer simple error messages over complex ones

# Interview Readiness
The code should be easy to explain verbally.
Avoid patterns that would be difficult for a junior developer to justify in an interview.

# Implementation Plan
Save the implementation plan in the file implementation_plan.md (steps and reasoning)