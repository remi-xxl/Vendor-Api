# VendorHub API

VendorHub API is a scalable backend service for a multi-vendor ecommerce platform.  
It handles authentication, order management, payment processing, and background job processing using queues.

## Features

- User authentication with JWT
- Vendor and product management
- Order creation and management
- Payment webhook processing
- Background job queues
- Queue monitoring dashboard
- Dockerized development environment

## Tech Stack

- Node.js
- Express
- PostgreSQL
- Redis
- BullMQ
- Prisma ORM
- Docker

## Architecture

Client → API → Redis Queue → Worker → PostgreSQL

Queues are used for asynchronous processing such as payment webhooks and order creation.
