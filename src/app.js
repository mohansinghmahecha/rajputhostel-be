const express = require('express');
const cors = require('cors');
const swaggerSpec = require('./config/swagger');

const app = express();

app.use(cors({
  origin: true,
  credentials: true,
}));
app.use(express.json())

// Swagger JSON endpoint
app.get("/api-docs/swagger.json", (req, res) => {
  res.json(swaggerSpec);
});

// Override swagger-initializer.js BEFORE static files
app.get("/api-docs/swagger-initializer.js", (req, res) => {
  res.type("application/javascript");
  res.send(`
    window.onload = function() {
      window.ui = SwaggerUIBundle({
        url: "/api-docs/swagger.json",
        dom_id: '#swagger-ui',
        presets: [
          SwaggerUIBundle.presets.apis,
          SwaggerUIStandalonePreset
        ],
        layout: "StandaloneLayout"
      });
    };
  `);
});

// Swagger UI static files (CSS, JS, etc.)
const swaggerUiDist = require("swagger-ui-dist").absolutePath();
app.use("/api-docs", express.static(swaggerUiDist));

// Routes
app.use("/api/auth", require("./routes/auth.routes"));
// app.use("/api/students", require("./routes/student.routes"));


module.exports = app;
