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

// Read JSON webhook data
app.use(express.json());
const LOG_FILE = path.join(__dirname, "razorpay_events.json");

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Hello World</title>
      </head>
      <body>
        <h1>Hello World!</h1>
        <h1></h1?
        <p>Node.js Express server is running.</p>
      </body>
    </html>
  `);
});
/*
app.post("/razorpay-webhook", (req, res) => {
  console.log("Razorpay webhook received:");
  console.log(JSON.stringify(req.body, null, 2));

  // Example: get the event name
   const event = req.body.event;

  console.log("Event:", event);

  // Tell Razorpay we received it
  res.status(200).json({
    success: true,
    message: "Webhook received"
  });
});*/


app.post("/razorpay-webhook", (req, res) => {
  console.log("Razorpay webhook received:");
  
  const eventData = req.body;
  const eventName = eventData.event;

  console.log("Event:", eventName);

  // Read existing events, append new one, and save
  fs.readFile(LOG_FILE, "utf8", (err, data) => {
    let events = [];
    
    if (!err && data) {
      try {
        events = JSON.parse(data);
      } catch (parseErr) {
        console.error("Error parsing JSON file, resetting to empty array.");
      }
    }

    // Add the new event object to the array
    events.push({
      timestamp: new Date().toISOString(),
      ...eventData
    });

    fs.writeFile(LOG_FILE, JSON.stringify(events, null, 2), (writeErr) => {
      if (writeErr) {
        console.error("Failed to save event to JSON file:", writeErr);
      } else {
        console.log("Event saved to JSON file.");
      }
    });
  });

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
