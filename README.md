# Node.js + LiquidJS + Tailwind CSS (MVC)

A modern, lightweight boilerplate for building Node.js web applications using the MVC pattern, LiquidJS as the template engine, and Tailwind CSS for styling.

## 🚀 Features

- **MVC Architecture**: Organized directory structure (Models, Views, Controllers).
- **LiquidJS**: Powerful and flexibile template engine.
- **Tailwind CSS**: Utility-first CSS framework with PostCSS and Autoprefixer.
- **Live Reload**: Integrated **Nodemon** (server restart) and **Browser-Sync** (UI refresh) for a smooth developer experience.
- **Concurrent Execution**: Run server, tailwind watcher, and browser-sync with a single command.

## 🛠 Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher)
- [Yarn](https://yarnpkg.com/) or [NPM](https://www.npmjs.com/)

## 📦 Installation

1. Clone or download the repository.
2. Navigate to the project directory:
   ```bash
   cd node_liquid
   ```
3. Install dependencies:
   ```bash
   yarn install
   # or
   npm install
   ```

## 🚀 Getting Started

To start the development server with live reload and automatic Tailwind CSS compilation:

```bash
yarn dev
# or
npm run dev
```

The application will be available at:
- **Proxy/UI**: [http://localhost:3001](http://localhost:3001) (Use this for live reload)
- **Local Server**: [http://localhost:3000](http://localhost:3000)
- **Browser-Sync UI**: [http://localhost:3002](http://localhost:3002)

## 📁 Project Structure

```text
node_liquid/
├── src/
│   ├── app.js             # Main entry point
│   ├── controllers/       # Controller logic (MVC)
│   ├── models/            # Data models (MVC)
│   ├── routes/            # Express routes
│   ├── views/             # Liquid templates (.liquid)
│   │   ├── layouts/       # Main layout wrappers
│   │   └── index.liquid   # Home view
│   └── public/            # Static assets
│       └── css/           # Tailwind input/output
├── tailwind.config.js     # Tailwind configuration
├── postcss.config.js      # PostCSS configuration
└── package.json           # Scripts and dependencies
```

## 📜 Available Scripts

- `yarn dev`: Starts the development environment (Nodemon + Tailwind + Browser-Sync).
- `yarn start`: Starts the production server (Node.js only).
- `yarn build:css`: Compiles Tailwind CSS for production.

## 🤝 Credits

Developed by **[Carlos Orioli](https://rogerioli.vercel.app)**.
[GitHub](https://github.com/rogeriorioli)

---
*Created with ❤️ using Node.js, LiquidJS and Tailwind CSS.*
