const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send(`
    <body style="font-family: Arial; background:#111; color:white; text-align:center; padding-top:80px;">
      <h1>CI/CD Red Hat OpenShift Local</h1>
      <p>Aplikasi berhasil berjalan di OpenShift Local.</p>
      <h2>Version: 2.0 - Updated by OpenShift Build</h2>
      <p>Implementasi Continuous Integration dan Continuous Deployment Menggunakan Red Hat OpenShift</p>
    </body>
  `);
});

app.listen(8080, () => {
  console.log("Server running on port 8080");
});