# Install and run

## 1. Open the project in VS Code

Open the folder containing `package.json`.

## 2. Install dependencies

```bash
npm install
```

## 3. Run the development server

```bash
npm run dev
```

## 4. Open the local site

Vite will show a local URL in the terminal. It is usually:

```text
http://localhost:5173/
```

## Common issue: `vite: command not found`

Run:

```bash
npm install
```

Then try again:

```bash
npm run dev
```

## Common issue: blank page

Open the browser developer console. Most blank pages are caused by a JavaScript error. This package has been build-tested with:

```bash
npm run build
```
