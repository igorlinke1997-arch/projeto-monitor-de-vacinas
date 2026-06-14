const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const { MongoClient } = require('mongodb');

const app = express();
app.use(express.json());

// 🌐 ROTA RAIZ (resolve "Cannot GET /")
app.get('/', (req, res) => {
  res.json({
    status: "online",
    projeto: "Monitoramento de Vacinas",
    websocket: "ativo",
    mongo: "conectando/conectado"
  });
});

// HTTP + Socket
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }
});

// MongoDB
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);
const dbName = 'smart_city_health';

let db;

// 🔌 Conexão Mongo
async function conectar() {
  await client.connect();
  db = client.db(dbName);

  await db.collection('historico_vacinas').createIndex(
    { geladeira_id: 1, data_hora_bucket: 1 },
    { unique: true }
  );

  console.log("🍃 MongoDB conectado");
}

conectar();

// 🧠 Middleware de segurança (evita crash antes do Mongo conectar)
app.use((req, res, next) => {
  if (!db) {
    return res.status(503).json({ error: "Banco ainda conectando..." });
  }
  next();
});

// 📡 Socket
io.on('connection', (socket) => {
  console.log("📡 Cliente conectado");
});

// 🔥 INGESTÃO DE DADOS (Sensor)
app.post('/api/telemetria', async (req, res) => {
  const { geladeira_id, temperatura } = req.body;
  const agora = new Date();

  const bucket = new Date();
  bucket.setMinutes(0, 0, 0); // agrupa por hora

  try {
    const colecao = db.collection('historico_vacinas');

    await colecao.updateOne(
      {
        geladeira_id,
        data_hora_bucket: bucket
      },
      {
        $inc: { quantidade_leituras: 1 },
        $push: {
          leituras: {
            timestamp: agora,
            temperatura: parseFloat(temperatura)
          }
        }
      },
      { upsert: true }
    );

    // 🔴 TEMPO REAL (WebSocket)
    io.emit("nova_leitura", {
      geladeira_id,
      temperatura,
      timestamp: agora
    });

    res.status(201).json({ status: "OK" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro no servidor" });
  }
});

// 📊 BUSCA HISTÓRICA
app.get('/api/historico/:id', async (req, res) => {
  const colecao = db.collection('historico_vacinas');

  const dados = await colecao
    .find({ geladeira_id: req.params.id })
    .sort({ data_hora_bucket: -1 })
    .limit(10)
    .toArray();

  res.json(dados);
});

//  START SERVER
server.listen(3000, () => {
  console.log("🚀 Servidor rodando em http://localhost:3000");
});