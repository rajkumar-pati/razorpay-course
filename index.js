

/*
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
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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
        <h1><form><script src="https://checkout.razorpay.com/v1/payment-button.js" data-payment_button_id="pl_U3JHBvTZ7CVcRb" async> </script> </form></h1>
        <p>Node.js Express server is running.</p>
        <a href="/json">json view</a>
      </body>
    </html>
  `);
});



app.get('/json', (req, res) => {
  fs.readFile(path.join(__dirname, 'razorpay_events.json'), 'utf8', (err, raw) => {
    if (err) return res.status(500).json({ error: 'Could not read data.json' });
    try {
      res.json(JSON.parse(raw));
    } catch (e) {
      res.status(500).json({ error: 'data.json is not valid JSON' });
    }
  });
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

*/



import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000; // Render sets PORT for you

app.use(express.json());

const LOG_FILE = path.join(__dirname, "razorpay_events.json");

// Helper: read events, return [] if file is missing or invalid
function readEvents() {
  try {
    return JSON.parse(fs.readFileSync(LOG_FILE, "utf8"));
  } catch {
    return [];
  }
}

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head><title>Hello World</title></head>
      <body>
        <h1>Hello World!</h1>
        <form>
          <script src="https://checkout.razorpay.com/v1/payment-button.js"
                  data-payment_button_id="pl_U3JHBvTZ7CVcRb" async></script>
        </form>
        <p>Node.js Express server is running.</p>
        <a href="/json">json view</a>
      </body>
    </html>
  `);
});

// Live JSON view: read fresh on every request
app.get("/json", (req, res) => {
  res.json(readEvents());
});

app.post("/razorpay-webhook", (req, res) => {
  const eventData = req.body;
  console.log("Razorpay event:", eventData.event);

  const events = readEvents();
  events.push({ timestamp: new Date().toISOString(), ...eventData });
  fs.writeFileSync(LOG_FILE, JSON.stringify(events, null, 2));

  res.status(200).json({ success: true, message: "Webhook received" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
