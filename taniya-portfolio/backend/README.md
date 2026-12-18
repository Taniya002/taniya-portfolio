# Portfolio backend

Setup (once):
    npm install express cors express-rate-limit mongoose nodemailer dotenv
    copy .env.example to .env and fill the values
    npm start

Test: open http://localhost:5000/health (should show "ok").
Deploy on Render: new Web Service, build command `npm install express cors express-rate-limit mongoose nodemailer dotenv`, start command `npm start`, add the same variables from .env in Environment.
Then put the Render URL in API_URL at the top of main.js in the website.
