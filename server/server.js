import express from 'express'
import "dotenv/config"
import cors from "cors"

// initialize express app()
const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.send("Server is listening"));
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is Listening at PORT ${PORT}`);
})

