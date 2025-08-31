# Amazon Cypress UI Automation (Secure .env Version)

## Setup
1. Clone the repo  
   ```bash
   git clone <repo_url>
   cd amazon-cypress-framework
   ```
2. Install dependencies  
   ```bash
   npm install
   ```

## Environment Variables
- `.env.qa`, `.env.stage`, `.env.prod` store credentials & base URLs.
- Never commit these to GitHub (already in `.gitignore`).

Example `.env.qa`:
```env
BASE_URL=https://www.amazon.com
USERNAME=qa_test_user@example.com
PASSWORD=qa_password
```

## Run Tests
- QA:
  ```bash
  ENV=qa npm run test
  ```
- Stage:
  ```bash
  ENV=stage npm run test
  ```
- Prod:
  ```bash
  ENV=prod npm run test
  ```

## CI/CD
- GitHub Actions workflow is located at `.github/workflows/cypress.yml`
- Runs automatically on push/PR to `main` branch using QA environment.
