const topics = [
  {
    id: 1,
    title: "JWT",
    overview:
      "JSON Web Token, usually called JWT, is a compact way to send signed information between a client and a server. In web applications it is often used after login so the client can prove who the user is on later requests without storing session data on the server.",
    example: `import jwt from "jsonwebtoken";

const token = jwt.sign(
  { userId: 42, role: "admin" },
  "secret-key",
  { expiresIn: "1h" }
);

const payload = jwt.verify(token, "secret-key");
console.log(payload.userId);`
  },
  {
    id: 2,
    title: "Mongoose",
    overview:
      "Mongoose is an Object Data Modeling library for MongoDB and Node.js. It lets developers define schemas, create models, validate documents, and work with MongoDB using clean JavaScript methods.",
    example: `import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, required: true }
});

const User = mongoose.model("User", userSchema);
const user = await User.create({ name: "Azka", email: "azka@example.com" });`
  },
  {
    id: 3,
    title: "bcrypt",
    overview:
      "bcrypt is a password hashing library. Instead of saving plain passwords, applications hash passwords with bcrypt and later compare login attempts against the stored hash.",
    example: `import bcrypt from "bcrypt";

const password = "myPassword123";
const hashedPassword = await bcrypt.hash(password, 10);

const isMatch = await bcrypt.compare("myPassword123", hashedPassword);
console.log(isMatch);`
  },
  {
    id: 4,
    title: "MVC",
    overview:
      "MVC stands for Model View Controller. It is a pattern that separates data logic, user interface logic, and request handling logic so applications are easier to organize and maintain.",
    example: `// route
router.get("/topics", topicController.getAllTopics);

// controller
export const getAllTopics = (req, res) => {
  res.json(topics);
};

// model
const topics = [{ id: 1, title: "MVC" }];`
  },
  {
    id: 5,
    title: "Schema",
    overview:
      "A schema describes the shape of data. In backend development, schemas are commonly used to define fields, data types, default values, and validation rules for records.",
    example: `const articleSchema = {
  title: "string",
  author: "string",
  published: "boolean",
  createdAt: "date"
};`
  },
  {
    id: 6,
    title: "Middlewares",
    overview:
      "Middleware functions run between the incoming request and the final response. In Express, middleware can log requests, parse JSON, check permissions, handle errors, or attach useful data to the request object.",
    example: `const logger = (req, res, next) => {
  console.log(\`\${req.method} \${req.url}\`);
  next();
};

app.use(logger);
app.use(express.json());`
  },
  {
    id: 7,
    title: "SSR",
    overview:
      "Server Side Rendering means the server generates the HTML for a page before sending it to the browser. SSR can improve first-load performance and make pages easier for search engines to read.",
    example: `app.get("/profile", async (req, res) => {
  const user = await getUser();
  res.send(\`
    <html>
      <body><h1>\${user.name}</h1></body>
    </html>
  \`);
});`
  },
  {
    id: 8,
    title: "CSR",
    overview:
      "Client Side Rendering means the browser downloads JavaScript and builds the page in the client. React apps built with Vite commonly use CSR, where components fetch data and render views in the browser.",
    example: `import { useEffect, useState } from "react";

function Topics() {
  const [topics, setTopics] = useState([]);

  useEffect(() => {
    fetch("/api/topics")
      .then((res) => res.json())
      .then(setTopics);
  }, []);

  return topics.map((topic) => <h2 key={topic.id}>{topic.title}</h2>);
}`
  }
];

export default topics;
