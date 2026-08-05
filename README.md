# 🧊 Sistema Inteligente de Monitoramento de Vacinas

## 📋 Descrição
OBS: Este foi o meu primeiro projeto feito na faculdade. Por isso deve haver alguns erros, no entanto tentei fazer conforme foi proposto no curso!

Este projeto tem como objetivo monitorar em tempo real a temperatura de uma geladeira utilizada para armazenamento de vacinas, garantindo que elas permaneçam dentro da faixa segura de conservação.

O sistema utiliza Arduino para realizar a leitura da temperatura, MQTT para transmissão dos dados, Node.js como servidor principal, Socket.IO para atualização em tempo real do dashboard, MongoDB para armazenamento histórico das leituras utilizando o Bucket Pattern, além de envio de alertas por e-mail e SMS quando ocorre temperatura crítica ou falha no sensor.

---

## 🚀 Tecnologias Utilizadas

- Node.js
- Express
- Arduino UNO
- Sensor de Temperatura
- MQTT (Mosquitto)
- Socket.IO
- MongoDB
- Nodemailer
- Twilio
- HTML
- CSS
- JavaScript

---

## ⚙️ Arquitetura do Sistema

```
Arduino
     │
     ▼
Sensor de Temperatura
     │
     ▼
MQTT (Mosquitto)
     │
     ▼
Backend Node.js
     ├── Dashboard Web
     ├── MongoDB
     ├── E-mail
     └── SMS
```

---

## 📦 Funcionalidades

- Monitoramento da temperatura em tempo real.
- Dashboard atualizado automaticamente via WebSocket.
- Cálculo da média móvel da temperatura.
- Alerta quando a temperatura ultrapassa 8°C.
- Alerta quando o sensor fica offline.
- Envio automático de e-mail.
- Envio automático de SMS (Twilio).
- Armazenamento das leituras no MongoDB utilizando Bucket Pattern.

---

## 🗄️ Banco de Dados

O sistema utiliza o MongoDB para armazenar as leituras agrupadas por hora, reduzindo o número de documentos e melhorando o desempenho das consultas.

Exemplo de documento:

```json
{
  "geladeira_id": "geladeira1",
  "data_hora_bucket": "2026-06-14T17:00:00.000Z",
  "quantidade_leituras": 12,
  "leituras": [
    {
      "timestamp": "2026-06-14T17:01:10.000Z",
      "temperatura": 4.3
    }
  ]
}
```

---

## ▶️ Como executar

### 1. Instalar as dependências

```bash
npm install
```

### 2. Iniciar o Broker MQTT

```bash
cd "C:\Program Files\mosquitto"
.\mosquitto.exe -v
```

### 3. Iniciar o Backend

```bash
cd backend
node server.js
```

### 4. Iniciar o Sensor

```bash
cd sensor
node arduino-sensor.js
```

### 5. Abrir o Dashboard

Abra no navegador:

```
http://localhost:3000
```

---

## 📊 Fluxo do Sistema

1. O Arduino realiza a leitura da temperatura.
2. O valor é enviado via MQTT.
3. O Backend recebe os dados.
4. A temperatura é exibida em tempo real no Dashboard.
5. As leituras são armazenadas no MongoDB.
6. Caso a temperatura ultrapasse o limite ou o sensor fique offline, o sistema envia alertas por e-mail e SMS.

---

## 👨‍💻 Autor

**Igor Vargas Linke**

Projeto desenvolvido para a disciplina de Internet das Coisas (IoT), utilizando comunicação MQTT, monitoramento em tempo real, banco de dados NoSQL e envio automático de alertas.
