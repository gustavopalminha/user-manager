# ⚙️ BackOffice: User Management

This application was created for **User Management**.

---

## 🚀 Technologies Used

This project leverages a modern and robust technology stack:

* **Frontend Framework:** **Next.js 15** (A powerful React framework for production)
* **Runtime Environment:** **Node.js 24**
* **Component Library:** **Shadcn/ui**
* **End-to-End Testing:** **Cypress**
* **API Mocking:** **ReqRes** (Used for a mock API)

---

## ⚠️ Considerations

In a production app, real authentication and api request's would be done to change the resources. 

This was not built to be a production app.

---

## 🛠️ Getting Started

### Prerequisites

Ensure you have one of the following package managers installed: **npm**, **yarn**, **pnpm**, or **bun**. Next topic for how to install them.

Also, create an env file `.env` or `.env.local` with the following environment variables:

```
NEXT_PUBLIC_USER_SESSION_NAME="user_session"
NEXT_PUBLIC_THEME_SESSION_NAME="portal_theme"
REQRES_API_KEY="reqres-free-v1"
```

### Installation

Clone the repository and install the dependencies:

```bash
# Using npm
npm install
# or using yarn
yarn install
# or using pnpm
pnpm install
# or using bun
bun install
```

---

## 💻 Development

### Running the Development Server

Start the application in development mode:

```bash
# Using npm
npm run dev
# or using yarn
yarn dev
# or using pnpm
pnpm dev
# or using bun
bun dev
```
The application will be accessible at: **[http://localhost:3000](http://localhost:3000)**.

### Running with Docker

Alternatively, you can run the development environment using Docker:

1.  **Build the Docker Image:**
    ```bash
    docker build -t user-manager-dev .
    ```
2.  **Run the Container:**
    ```bash
    docker run -p 3000:3000 --env NODE_ENV=development --name user-manager-dev --rm user-manager-dev
    ```
The application will also be available at: **[http://localhost:3000](http://localhost:3000)**.

---

## 🏗️ Production Build

### Building and Starting the Application

To create a production build and start the server, use the following commands:

```bash
# Using npm
npm run build && npm run start 
# or using yarn
yarn build && yarn start
# or using pnpm
pnpm build && pnpm start
# or using bun
bun build && bun start
```

---

## ✅ Testing

This solution uses **Cypress** for End-to-End (E2E) testing. You have two options for running the tests.

**Note:** Before running the Cypress tests, you must have the application running in either **development** (`npm run dev`) or **production** (`npm run build && npm run start`) mode in a separate terminal.

### 🧪 Open Cypress Test Runner (Visual Editor)

Use this script to open the Cypress Test Runner, which allows you to visually create and run tests:

```bash
# Using npm
npm run cypress:open 
# or using yarn
yarn cypress:open
# or using pnpm
pnpm cypress:open
# or using bun
bun cypress:open
```

### 🤖 Run Tests in Headless Mode

Use this script to execute all tests in a command-line environment (headless mode), typically for CI/CD pipelines:

```bash
# Using npm
npm run cypress:headless 
# or using yarn
yarn cypress:headless
# or using pnpm
pnpm cypress:headless
# or using bun
bun cypress:headless
```

### Testing Example (Development Build)

To run the tests against the development build using npm:

1.  **Terminal 1 (Run the App):**
    ```bash
    npm run dev 
    ```
2.  **Terminal 2 (Run the Tests):**
    ```bash
    npm run cypress:headless 
    ```
