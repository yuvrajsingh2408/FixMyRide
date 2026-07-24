# Contributing to FixMyRide

Thank you for your interest in contributing to **FixMyRide**! We welcome contributions from the community to help make our multi-tenant roadside vehicle assistance platform even better.

---

## Code of Conduct

By participating in this project, you agree to abide by our [Code of Conduct](CODE_OF_CONDUCT.md).

---

## How to Contribute

### 1. Reporting Bugs
- Search existing [GitHub Issues](https://github.com/YOUR_USERNAME/FixMyRide/issues) to ensure the bug hasn't already been reported.
- If not, open a new issue using our **Bug Report** template.
- Include detailed steps to reproduce the issue, expected vs actual behavior, and relevant logs or screenshots.

### 2. Suggesting Features
- Open an issue using our **Feature Request** template.
- Explain the motivation and expected utility of the proposed feature.

### 3. Pull Requests
1. Fork the repository.
2. Create a topic branch from `main`:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. Make your code modifications following our style guidelines:
   - Ensure all linters pass: `npm run lint`
   - Run tests: `npm run test` and `cd backend && npm run test:native`
   - Verify production build succeeds: `npm run build`
4. Commit your changes with clear, descriptive messages:
   ```bash
   git commit -m "fix(auth): resolve JWT expiration handling"
   ```
5. Push your branch to GitHub and submit a Pull Request targeting `main`.

---

## Coding Standards

- **JavaScript / React**: Use modern ES6+ functional components and hooks.
- **Node.js**: Clean Express middleware architecture and async/await error handling.
- **Formatting**: Adhere to ESLint and Oxlint configurations provided in the repository.
