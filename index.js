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
            background: #000;
            color: #fff;
            min-height: 100vh;
            overflow-x: hidden;
          }

          /* Navigation - TRANSPARENT */
          .nav {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            background: rgba(0, 0, 0, 0.3);
            padding: 18px 60px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            z-index: 1000;
            backdrop-filter: blur(10px);
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          }

          .nav-left {
            display: flex;
            align-items: center;
            gap: 15px;
          }

.logo-icon {
  width: 55px;
  height: 55px;
  background: transparent;
  border-radius: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
}

.logo-icon svg {
  width: 55px;
  height: auto;
  fill: #D4AF37;
}

          .logo {
            font-size: 20px;
            font-weight: 700;
            color: #5EC1D8;
            letter-spacing: 0.5px;
          }

          .nav-center {
            display: flex;
            gap: 40px;
            list-style: none;
          }

          .nav-center a {
            color: #fff;
            text-decoration: none;
            font-size: 14px;
            font-weight: 600;
            transition: all 0.3s;
            position: relative;
          }

          .nav-center a::after {
            content: '';
            position: absolute;
            bottom: -5px;
            left: 0;
            width: 0;
            height: 2px;
            background: #5EC1D8;
            transition: width 0.3s;
          }

          .nav-center a:hover {
            color: #5EC1D8;
          }

          .nav-center a:hover::after {
            width: 100%;
          }

          .login-btn {
            background: transparent;
            color: #5EC1D8;
            padding: 8px 22px;
            border: 2px solid #5EC1D8;
            border-radius: 6px;
            font-size: 14px;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.3s;
            display: flex;
            align-items: center;
            gap: 6px;
          }

          .login-btn:hover {
            background: #5EC1D8;
            color: #000;
          }

          /* Hero Section with VIDEO */
          .hero {
            position: relative;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
          }

          .hero-video {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            z-index: 0;
          }

          .hero-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.7) 100%);
            z-index: 1;
          }

          .hero-container {
            position: relative;
            z-index: 2;
            width: 100%;
            max-width: 1400px;
            padding: 120px 60px 60px;
            display: grid;
            grid-template-columns: 1fr 450px;
            gap: 60px;
            align-items: center;
          }

          .hero-content {
            text-align: left;
          }

          .hero-logo {
            font-size: 72px;
            font-weight: 900;
            text-transform: uppercase;
            margin-bottom: 15px;
            background: linear-gradient(135deg, #D4AF37 0%, #FFD700 50%, #D4AF37 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            letter-spacing: 4px;
            line-height: 1.1;
            text-shadow: 0 0 40px rgba(212, 175, 55, 0.6);
          }

          .hero-subtitle {
            font-size: 16px;
            color: #e0e0e0;
            font-weight: 400;
            font-style: italic;
            margin-bottom: 40px;
            letter-spacing: 2px;
            text-transform: uppercase;
          }

          .hero-cta {
            background: linear-gradient(135deg, #D4AF37 0%, #FFD700 100%);
            color: #000;
            padding: 16px 50px;
            border: none;
            font-size: 15px;
            font-weight: 900;
            text-transform: uppercase;
            letter-spacing: 1.5px;
            cursor: pointer;
            transition: all 0.3s;
            text-decoration: none;
            display: inline-block;
            box-shadow: 0 8px 30px rgba(212, 175, 55, 0.5);
            border-radius: 4px;
          }

          .hero-cta:hover {
            transform: translateY(-3px);
            box-shadow: 0 12px 40px rgba(212, 175, 55, 0.7);
          }

          /* Info Cards - TRANSPARENT */
          .info-panel {
            display: flex;
            flex-direction: column;
            gap: 20px;
          }

          .info-card {
            background: rgba(0, 0, 0, 0.4);
            border: 2px solid #D4AF37;
            border-radius: 12px;
            padding: 28px;
            transition: all 0.3s;
            position: relative;
            overflow: hidden;
            backdrop-filter: blur(15px);
          }

          .info-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.15), transparent);
            transition: left 0.6s;
          }

          .info-card:hover::before {
            left: 100%;
          }

          .info-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 15px 40px rgba(212, 175, 55, 0.4);
            border-color: #FFD700;
            background: rgba(0, 0, 0, 0.5);
          }

          .info-label {
            font-size: 11px;
            color: #D4AF37;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 2px;
            margin-bottom: 10px;
            display: flex;
            align-items: center;
            gap: 6px;
          }

          .info-value {
            font-size: 22px;
            color: #fff;
            font-weight: 700;
            margin-bottom: 10px;
          }

          .badge {
            display: inline-block;
            background: rgba(34, 197, 94, 0.2);
            border: 2px solid #22c55e;
            color: #4ade80;
            padding: 5px 14px;
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 1px;
            border-radius: 4px;
          }

          .quote-card {
            background: rgba(0, 0, 0, 0.4);
            border: 2px solid #D4AF37;
            border-left: 5px solid #D4AF37;
            border-radius: 12px;
            padding: 28px;
            backdrop-filter: blur(15px);
          }

          .quote-card:hover {
            background: rgba(0, 0, 0, 0.5);
            box-shadow: 0 15px 40px rgba(212, 175, 55, 0.4);
          }

          .quote-label {
            font-size: 11px;
            color: #D4AF37;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 2px;
            margin-bottom: 14px;
            display: flex;
            align-items: center;
            gap: 6px;
          }

          .quote-text {
            font-size: 15px;
            line-height: 1.6;
            color: #fff;
            font-style: italic;
            font-weight: 400;
            margin-bottom: 10px;
          }

          .quote-author {
            font-size: 13px;
            color: #D4AF37;
            text-align: right;
            font-weight: 600;
          }

          .footer {
            text-align: center;
            padding: 25px;
            background: rgba(0, 0, 0, 0.8);
            color: #64748b;
            font-size: 13px;
            border-top: 1px solid rgba(212, 175, 55, 0.2);
          }

          /* Responsive */
          @media (max-width: 1200px) {
            .hero-container {
              grid-template-columns: 1fr;
              gap: 40px;
              text-align: center;
            }

            .hero-content {
              text-align: center;
            }

            .info-panel {
              max-width: 600px;
              margin: 0 auto;
            }
          }

          @media (max-width: 968px) {
            .nav {
              padding: 15px 30px;
            }

            .nav-center {
              display: none;
            }

            .hero-logo {
              font-size: 48px;
              letter-spacing: 2px;
            }

            .hero-container {
              padding: 100px 30px 40px;
            }
          }

          @media (max-width: 600px) {
.logo-icon {
  width: 120px !important;
  height: 120px !important;
}

.logo-icon svg {
  width: 120px !important;
  height: auto !important;
}

  .logo {
    font-size: 16px;
  }

            .hero-logo {
              font-size: 36px;
            }

            .hero-subtitle {
              font-size: 13px;
            }

            .hero-cta {
              padding: 14px 40px;
              font-size: 13px;
            }

            .quote-text {
              font-size: 13px;
            }
          }
        </style>
      </head>
      <body>
        <!-- Navigation -->
        <nav class="nav">
          <div class="nav-left">
            <div class="logo-icon">
  <svg width="70" height="70" viewBox="0 0 587.93 165" fill="currentColor">
    <path d="M98.77.33 0 46.07l24.61 93.66 18.73-2.3-5.15-58.89 6.15-2.74L54.96 136l32.01-3.93-5.69-65 6.09-2.71 11.68 66.23 32.38-3.98-6.23-71.25 6.16-2.74 12.77 72.43 32.01-3.93V19.71L98.77.33zm2.32 142.05 1.63 9.22 73.42 12.24v-30.68l-75.01 9.22h-.04z"/>
  </svg>
</div>
            <div class="logo">LEAGUE OF LEGENDS</div>
          </div>
          <ul class="nav-center">
            <li><a href="#home">Home</a></li>
            <li><a href="#info">Contact Us</a></li>
            <li><a href="#about">Social Media</a></li>
          </ul>
          <button class="login-btn">
            <span>👤</span>
            <span>Aspice</span>
          </button>
        </nav>

        <!-- Hero Section -->
        <section class="hero">
          <video class="hero-video" autoplay muted loop playsinline>
            <source src="https://cmsassets.rgpub.io/sanity/files/dsfx7636/news/8ab3e227121c53aacab0c9b9f7a48adbc65db520.webm" type="video/webm">
          </video>
          <div class="hero-overlay"></div>
          
          <div class="hero-container">
            <div class="hero-content">
              <h1 class="hero-logo">LEAGUE OF<br>LEGENDS</h1>
              <p class="hero-subtitle">Student Information Portfolio</p>
              <a href="#info" class="hero-cta">View Details</a>
            </div>

            <div class="info-panel">
              <div class="info-card">
                <div class="info-label">👤 FULL NAME</div>
                <div class="info-value">Aldrich Apuntar Mira</div>
              </div>

              <div class="info-card">
                <div class="info-label">📚 CLASS SECTION</div>
                <div class="info-value">SM - 4102</div>
                <span class="badge">● ACTIVE STUDENT</span>
              </div>

              <div class="quote-card">
                <div class="quote-label">💡 INSPIRATIONAL QUOTE</div>
                <div class="quote-text">
                  "The only way to do great work is to love what you do."
                </div>
                <div class="quote-author">— Steve Jobs</div>
              </div>
            </div>
          </div>
        </section>

        <!-- Footer -->
        <footer class="footer">
          <p>Deployed on Render.com | Powered by Node.js & Express</p>
        </footer>
      </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});