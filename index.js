const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>My Node.js App</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            max-width: 600px;
            margin: 50px auto;
            padding: 20px;
            background-color: #f5f5f5;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          }
          h1 { 
            color: #333;
            border-bottom: 3px solid #4CAF50;
            padding-bottom: 10px;
          }
          p { 
            font-size: 18px;
            line-height: 1.8;
            color: #555;
          }
          .quote {
            font-style: italic;
            color: #666;
            background-color: #fff;
            padding: 15px;
            border-left: 4px solid #4CAF50;
            margin-top: 20px;
          }
        </style>
      </head>
      <body>
        <h1>Student Information</h1>
        <p><strong>Full Name:</strong> Aldrich Apuntar Mira</p>
        <p><strong>Class Section:</strong> SM - 4102</p>
        <div class="quote">
          <p><strong>Inspirational Quote:</strong></p>
          <p>"The only way to do great work is to love what you do." - Steve Jobs</p>
        </div>
      </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});