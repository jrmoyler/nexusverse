// Learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom'

// Fix: Use require() to control load order and avoid circular dependencies
const { TextEncoder, TextDecoder } = require('util')

// Set up text encoding globals first
Object.assign(global, {
  TextEncoder,
  TextDecoder,
})

// Now add Web Fetch API polyfills using whatwg-node/fetch
// This package is specifically designed for Node.js environments
const { fetch, Request, Response, Headers, FormData } = require('@whatwg-node/fetch')

Object.assign(global, {
  fetch,
  Request,
  Response,
  Headers,
  FormData,
})

// Mock environment variables for testing
process.env.DATABASE_URL = 'postgresql://test:test@localhost:5432/test'
process.env.NEXTAUTH_SECRET = 'test-secret-key-for-testing-only'
process.env.NEXTAUTH_URL = 'http://localhost:3000'
