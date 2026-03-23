import { WebSocketServer } from 'ws';
import dotenv from "dotenv";

dotenv.config({
  path: "../../.env", // 👈 this is important
});
import { client } from '@repo/db/client'
const wss = new WebSocketServer({ port: 8080 });

wss.on('connection', async function connection(ws) {
  ws.on('error', console.error);

  ws.on('message', function message(data) {
    console.log('received: %s', data);
  });
  console.log("DB:", process.env.DATABASE_URL);

  const res = await client.user.create({
    data : {
        username : Math.random().toString(),
        password : Math.random().toString(),
    }
  })
  console.log(res)
  ws.send('something');
});