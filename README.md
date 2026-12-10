# OrangeHRM Playwright Test Suite

This project contains end-to-end UI tests for the OrangeHRM demo application, written with [Playwright](https://playwright.dev/).

## Test Coverage

- Login with valid credentials and verify the Dashboard
- Login with invalid credentials and verify the error
- Add a Job Title
- Add and verify a Job Category
- Add and verify a Work Shift
- Add and verify a Skill with a 100-character description
- Add and verify an Education level
- Add and verify a License
- Add and verify an Employment Status
- Add and verify a Pay Grade
- Add an Employee
- Add and verify a Buzz post
- Basic Playwright title and navigation examples

The admin and employee tests create records in the shared demo environment. Names are generated dynamically where needed, so test data may remain in the application after a run.

## Prerequisites

- Node.js 20 or later
- npm
- Internet access to `https://opensource-demo.orangehrmlive.com`

## Installation

```powershell
npm ci
npx playwright install chromium
```

On Linux, install the browser and its system dependencies with:

```sh
npx playwright install --with-deps chromium
```

## Credentials

The tests read `APP_USERNAME` and `APP_PASSWORD` from the environment. For local runs, create a `.env` file in the repository root:

```dotenv
APP_USERNAME=your_username
APP_PASSWORD=your_password
```

Do not commit `.env` or real credentials. The Playwright configuration also accepts the legacy `App_Username` and `App_Password` variable names for local compatibility.

GitHub Actions reads `APP_USERNAME` and `APP_PASSWORD` from the `QA` environment secrets.

## Running the Tests

Run the complete suite in Chromium:

```powershell
npx playwright test
```

Run an individual test file:

```powershell
npx playwright test tests/login/Login.spec.js
npx playwright test tests/admin/addjobtitle.spec.js
npx playwright test tests/admin/addjobcategory.spec.js
npx playwright test tests/admin/addworkshift.spec.js
npx playwright test tests/admin/addskill.spec.js
npx playwright test tests/admin/addeducation.spec.js
npx playwright test tests/admin/addlicense.spec.js
npx playwright test tests/admin/addemploymentstatus.spec.js
npx playwright test tests/admin/addpaygrade.spec.js
npx playwright test tests/PIM/addemployee.spec.js
npx playwright test tests/Buzz/addpost.spec.js
```

Run tests in headed mode or use the Playwright UI:

```powershell
npx playwright test --headed
npx playwright test --ui
```

Open the latest HTML report:

```powershell
npx playwright show-report
```

## Configuration and CI

The Playwright configuration is in [playwright.config.js](playwright.config.js). It sets the demo site as the base URL, uses Desktop Chrome, enables HTML reporting, and captures traces, screenshots, and videos for tests. Assertions have a 20-second timeout. Tests retry once locally and twice in CI.

The GitHub Actions workflow at [.github/workflows/playwright.yml](.github/workflows/playwright.yml) installs dependencies and Chromium, runs the test suite on pushes and pull requests to `main` or `master` and on a daily schedule, and uploads the HTML report.

## Project Structure

```text
.
|-- .github/
|   `-- workflows/
|       `-- playwright.yml
|-- testdata/
|   |-- addempdata/
|   |   `-- empdata.json
|   |-- employmentstatusdata/
|   |   `-- employmentstatusdata.json
|   |-- logindata/
|   |   `-- logindata.json
|   `-- paygradedata/
|       `-- paygradedata.json
|-- tests/
|   |-- admin/
|   |   |-- addjobcategory.spec.js
|   |   |-- addworkshift.spec.js
|   |   |-- addeducation.spec.js
|   |   |-- addlicense.spec.js
|   |   |-- addskill.spec.js
|   |   |-- addemploymentstatus.spec.js
|   |   |-- addjobtitle.spec.js
|   |   `-- addpaygrade.spec.js
|   |-- login/
|   |   `-- Login.spec.js
|   |-- PIM/
|   |   `-- addemployee.spec.js
|   |-- Buzz/
|   |   `-- addpost.spec.js
|   `-- example.spec.js
|-- playwright.config.js
|-- package.json
`-- package-lock.json
```

Generated files such as `node_modules/`, `test-results/`, and `playwright-report/` are excluded by [.gitignore](.gitignore).

## Notes

- The OrangeHRM demo site is shared and may change or be temporarily unavailable.
- Admin and employee tests create records; repeated runs can add more test data.
