const socket =
 io("http://localhost:3000");

socket.on("dados", (dados)=>{

 document
  .getElementById("temp")
  .innerText =
   dados.temperatura + " °C";

 document
  .getElementById("media")
  .innerText =
   dados.media.toFixed(2) + " °C";

});

socket.on("alerta", (msg)=>{

 document
  .getElementById("alerta")
  .innerText = msg;

});