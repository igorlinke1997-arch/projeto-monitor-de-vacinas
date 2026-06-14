const axios = require('axios');

setInterval(() => {
  const temperatura = (3 + Math.random() * 3).toFixed(1);

  axios.post("http://localhost:3000/api/telemetria", {
    geladeira_id: "posto_central_01",
    temperatura
  });

  console.log("Enviado:", temperatura);
}, 3000);