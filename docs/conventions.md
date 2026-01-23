**Practical, production-oriented guide** to **Node.js (Express) API naming conventions** and **common project setup patterns**.

---

## 1. API NAMING CONVENTIONS (REST-Focused)

### 1.1 General Rules (Industry Standard)

| Aspect           | Convention                      | Example              |
| ---------------- | ------------------------------- | -------------------- |
| Base path        | `/api/v1` (versioned)           | `/api/v1/health`     |
| Resource naming  | **Plural nouns**                | `/users`, `/orders`  |
| Case             | **kebab-case** or **lowercase** | `/user-profiles`     |
| HTTP verbs       | Use verbs via HTTP method       | `GET /users`         |
| Actions          | Avoid verbs in URLs             | `/getUsers`        |
| Status endpoints | Singular noun                   | `/health`, `/status` |

**Health endpoint is an exception** – it’s not a resource collection.

---

### 1.2 Health API Naming (Best Practice)

```http
GET /api/v1/health
```

Optional expansions:

```http
GET /api/v1/health/live
GET /api/v1/health/ready
```

Used by:

* Load balancers
* Kubernetes
* Monitoring systems

---

## 2. PROJECT SETUP OPTIONS (FROM SIMPLE → ENTERPRISE)

---

# SETUP 1: **Minimal / Starter API**

*Best for small services, POCs, learning*

```
src/
├── app.js
├── server.js
└── routes/
    └── health.route.js
```

### Naming Rules

* Files: `*.route.js`
* Routes grouped by purpose
* No over-engineering

### Example

**routes/health.route.js**

```js
const express = require('express');
const router = express.Router();

router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'UP',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
```

**app.js**

```js
const express = require('express');
const healthRoutes = require('./routes/health.route');

const app = express();

app.use('/api/v1', healthRoutes);

module.exports = app;
```

---

# SETUP 2: **Controller-Based Structure (Most Common)**

*Best for real APIs, CRUD-heavy systems*

```
src/
├── app.js
├── server.js
├── routes/
│   └── health.routes.js
├── controllers/
│   └── health.controller.js
└── services/
    └── health.service.js
```

### Naming Rules

| Layer      | Naming            |
| ---------- | ----------------- |
| Route      | `*.routes.js`     |
| Controller | `*.controller.js` |
| Service    | `*.service.js`    |

---

### Health Example

**routes/health.routes.js**

```js
const express = require('express');
const healthController = require('../controllers/health.controller');

const router = express.Router();

router.get('/health', healthController.checkHealth);

module.exports = router;
```

**controllers/health.controller.js**

```js
const healthService = require('../services/health.service');

exports.checkHealth = (req, res) => {
  const result = healthService.getStatus();
  res.status(200).json(result);
};
```

**services/health.service.js**

```js
exports.getStatus = () => {
  return {
    status: 'UP',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  };
};
```

---

# SETUP 3: **Domain / Module-Based Structure (Recommended for You)**

*Best for scalable systems, microservices, clean architecture*

```
src/
├── app.js
├── server.js
├── modules/
│   └── health/
│       ├── health.routes.js
│       ├── health.controller.js
│       ├── health.service.js
│       └── health.schema.js (optional)
└── shared/
    ├── middleware/
    └── utils/
```

### Why this is powerful

* Everything related to **health** lives together
* Easy to extract into a microservice
* Very clean imports

---

### Health Module Example

**modules/health/health.routes.js**

```js
const express = require('express');
const controller = require('./health.controller');

const router = express.Router();

router.get('/', controller.check);

module.exports = router;
```

**modules/health/health.controller.js**

```js
const service = require('./health.service');

exports.check = (req, res) => {
  res.status(200).json(service.status());
};
```

**modules/health/health.service.js**

```js
exports.status = () => ({
  service: 'api',
  status: 'UP',
  uptime: process.uptime(),
  timestamp: new Date().toISOString()
});
```

**app.js**

```js
const express = require('express');
const healthRoutes = require('./modules/health/health.routes');

const app = express();

app.use('/api/v1/health', healthRoutes);

module.exports = app;
```

---

# SETUP 4: **Enterprise / Clean Architecture**

*Best for large teams, long-term systems*

```
src/
├── app.js
├── server.js
├── api/
│   └── v1/
│       └── health.routes.js
├── controllers/
│   └── health.controller.js
├── services/
│   └── health.service.js
├── domain/
│   └── health.entity.js
├── infrastructure/
│   └── monitoring.provider.js
```

### Key Principle

* **API layer knows nothing about infrastructure**
* Easy to swap databases, monitoring tools

---

## 3. FILE & NAMING CONVENTIONS SUMMARY

### Files

```txt
health.routes.js
health.controller.js
health.service.js
```

### Functions

```js
checkHealth()
getHealthStatus()
```

### URLs

```http
GET /api/v1/health
GET /api/v1/users
POST /api/v1/orders
```

---

## 4. WHAT I RECOMMEND FOR YOU (Based on Your Projects)

Given your:

* Express + TypeScript usage
* Multi-service mindset
* Long-term scalability goals

**Use Setup #3 (Module-Based Structure)**
It maps perfectly to:

* Microservices
* Feature ownership
* Clean testing

---

## 5. OPTIONAL: ADVANCED HEALTH ENDPOINT

```http
GET /api/v1/health
```

```json
{
  "status": "UP",
  "checks": {
    "database": "UP",
    "cache": "UP",
    "queue": "DOWN"
  }
}
```
