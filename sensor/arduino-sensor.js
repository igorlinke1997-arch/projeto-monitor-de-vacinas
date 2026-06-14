const mqtt = require("mqtt");

const { SerialPort } =
 require("serialport");

const { ReadlineParser } =
 require("@serialport/parser-readline");

const mqttClient =
 mqtt.connect("mqtt://localhost:1883");

const porta =
 new SerialPort({
   path: "COM3",
   baudRate: 9600
 });

const parser =
 porta.pipe(
  new ReadlineParser({
    delimiter: "\r\n"
  })
 );

parser.on("data", (linha)=>{

 console.log("Arduino:", linha);

 if(linha.startsWith("TEMP:")){

   const temperatura =
    linha.replace("TEMP:","");

   const dados = {

     temperatura,

     timestamp:
      new Date()

   };

   mqttClient.publish(
    "vacina/geladeira1",
    JSON.stringify(dados)
   );

   console.log(
    "MQTT enviado:",
    dados
   );
 }

});