import express, { Request, Response } from 'express';
const app = express();

import userRoutes from './routes/user.route';
import divisiRoutes from './routes/divisi.route';

// 1. Import Swagger JSDoc (swagger-ui-express sudah tidak dipakai karena kita pakai Stoplight)
import swaggerSpec from './config/swagger';

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2. Setup Route untuk menghasilkan JSON spec OpenAPI
app.get("/api-docs.json", (req: Request, res: Response) => {
  res.setHeader("Content-Type", "application/json");
  res.send(swaggerSpec);
});

// 3. Setup Route untuk UI Stoplight Elements
app.get("/api-docs", (req: Request, res: Response) => {
  res.send(`
    <!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
        <title>UrbanSolve API Docs (Stoplight)</title>
        <script src="https://unpkg.com/@stoplight/elements/web-components.min.js"></script>
        <link rel="stylesheet" href="https://unpkg.com/@stoplight/elements/styles.min.css">
      </head>
      <body>
        <elements-api
          apiDescriptionUrl="/api-docs.json"
          router="hash"
          layout="sidebar"
        />
      </body>
    </html>
  `);
});

app.use("/users", userRoutes);
app.use("/divisi", divisiRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
  console.log("Stoplight API Docs available at http://localhost:3000/api-docs");
});
