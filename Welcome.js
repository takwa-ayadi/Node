// welcome.js
const fs = require("fs");

// 1- Créer le fichier welcome.txt
fs.writeFile("welcome.txt", "Hello Node", (err) => {
  if (err) throw err;
  console.log("welcome.txt créé avec succès !");
});

// 2- Lire le fichier welcome.txt
fs.readFile("welcome.txt", "utf8", (err, data) => {
  if (err) throw err;
  console.log("Contenu du fichier :", data);
});
