import express from "express"
import dotenv from "dotenv";

dotenv.config({
  path: "../../.env", // 👈 this is important
});
import { client } from '@repo/db/client'
const app = express();
app.use(express.json());

app.get('/', async(req, res) => {
    const user = await client.user.findFirst()
    res.json({
        message : `Hello from ${user}`
    })
})

app.post('/signup', async (req, res) => {
    console.log("DB:", process.env.DATABASE_URL);
    try {
        const { username, password } = req.body;

        const user = await client.user.create({
            data: { username, password }
        });

        res.json({
            message: `Hello from ${user.username}`,
            id: user.id
        });

    } catch (e: any) {
        console.log("FULL ERROR:", e);
        res.status(500).json({
            error: e.message,
            code: e.code
        });
    }
});

app.listen(3000);