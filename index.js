// const http = require("http");

// const PORT = 3000;

// const server = http.createServer((req, res) => {
//   res.writeHead(200, { "Content-Type": "text/plain" });
//   res.end("Hello, Node.js!");
// });

// server.listen(PORT, () => {
//   console.log(`Server running at http://localhost:${PORT}`);

// });




// echo "# razorpay-course" >> README.md
// git init
// git add README.md
// git commit -m "first commit"
// git branch -M main
// git remote add origin https://github.com/rajkumar-pati/razorpay-course.git
// git push -u origin main
const express = require("express");

const app = express();
const PORT = 3000;
const event ;
// Read JSON webhook data
app.use(express.json());


app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Hello World</title>
      </head>
      <body>
        <h1>Hello World!</h1>
        <h1>`event`</h1?
        <p>Node.js Express server is running.</p>
      </body>
    </html>
  `);
});

app.post("/razorpay-webhook", (req, res) => {
  console.log("Razorpay webhook received:");
  console.log(JSON.stringify(req.body, null, 2));

  // Example: get the event name
   event = req.body.event;

  console.log("Event:", event);

  // Tell Razorpay we received it
  res.status(200).json({
    success: true,
    message: "Webhook received"
  });
});

app.get("/", (req, res) => {
  res.send("Webhook server is running");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
