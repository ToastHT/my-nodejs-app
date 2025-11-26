const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>My Node.js App - Student Portfolio</title>
        <style>
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          
          body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;
          }
          
          .container {
            background: white;
            max-width: 650px;
            width: 100%;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            overflow: hidden;
            animation: slideUp 0.6s ease-out;
          }
          
          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            padding: 40px 30px;
            text-align: center;
            color: white;
          }
          
          .header h1 {
            font-size: 32px;
            margin-bottom: 10px;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
          }
          
          .header .subtitle {
            font-size: 16px;
            opacity: 0.9;
            font-weight: 300;
          }
          
          .content {
            padding: 40px 30px;
          }
          
          .info-card {
            background: #f8f9fa;
            border-left: 5px solid #667eea;
            padding: 20px;
            margin-bottom: 20px;
            border-radius: 8px;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }
          
          .info-card:hover {
            transform: translateX(5px);
            box-shadow: 0 5px 15px rgba(0,0,0,0.1);
          }
          
          .info-card .label {
            font-size: 14px;
            color: #667eea;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 8px;
          }
          
          .info-card .value {
            font-size: 20px;
            color: #333;
            font-weight: 500;
          }
          
          .quote-section {
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
            padding: 30px;
            border-radius: 15px;
            margin-top: 30px;
            position: relative;
            overflow: hidden;
          }
          
          .quote-section::before {
            content: '"';
            position: absolute;
            top: -10px;
            left: 10px;
            font-size: 100px;
            color: rgba(255,255,255,0.2);
            font-family: Georgia, serif;
          }
          
          .quote-section .quote-label {
            font-size: 14px;
            color: white;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 15px;
            position: relative;
            z-index: 1;
          }
          
          .quote-section .quote-text {
            font-size: 20px;
            line-height: 1.6;
            color: white;
            font-style: italic;
            position: relative;
            z-index: 1;
            text-shadow: 1px 1px 2px rgba(0,0,0,0.1);
          }
          
          .quote-section .quote-author {
            font-size: 16px;
            color: rgba(255,255,255,0.9);
            margin-top: 15px;
            text-align: right;
            position: relative;
            z-index: 1;
          }
          
          .footer {
            text-align: center;
            padding: 20px;
            color: #999;
            font-size: 14px;
            border-top: 1px solid #eee;
          }
          
          .badge {
            display: inline-block;
            background: #667eea;
            color: white;
            padding: 5px 15px;
            border-radius: 20px;
            font-size: 12px;
            margin-top: 10px;
          }
          
          @media (max-width: 600px) {
            .header h1 {
              font-size: 24px;
            }
            
            .content {
              padding: 30px 20px;
            }
            
            .quote-section .quote-text {
              font-size: 18px;
            }
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎓 Student Information</h1>
            <p class="subtitle">Final Project - Node.js Deployment</p>
          </div>
          
          <div class="content">
            <div class="info-card">
              <div class="label">👤 Full Name</div>
              <div class="value">Aldrich Apuntar Mira</div>
            </div>
            
            <div class="info-card">
              <div class="label">📚 Class Section</div>
              <div class="value">SM - 4102</div>
              <span class="badge">Active Student</span>
            </div>
            
            <div class="quote-section">
              <div class="quote-label">💡 Inspirational Quote</div>
              <div class="quote-text">
                "The only way to do great work is to love what you do."
              </div>
              <div class="quote-author">— Steve Jobs</div>
            </div>
          </div>
          
          <div class="footer">
            <p>Deployed on Render.com | Powered by Node.js & Express</p>
          </div>
        </div>
      </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});