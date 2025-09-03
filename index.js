import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Conexión a MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("MongoDB conectado"))
.catch(err => console.error("Error al conectar MongoDB:", err));

// Esquema y modelo de medicamentos
const medicamentoSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  precio: { type: Number, required: true },
  presentacion: { type: String, required: true }
});

const Medicamento = mongoose.model("Medicamento", medicamentoSchema);

// Rutas CRUD
app.get("/medicamentos", async (req, res) => {
  const meds = await Medicamento.find();
  res.json(meds);
});

app.post("/medicamentos", async (req, res) => {
  const nuevo = new Medicamento(req.body);
  await nuevo.save();
  res.json(nuevo);
});

app.put("/medicamentos/:id", async (req, res) => {
  const actualizado = await Medicamento.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(actualizado);
});

app.delete("/medicamentos/:id", async (req, res) => {
  await Medicamento.findByIdAndDelete(req.params.id);
  res.json({ message: "Medicamento eliminado" });
});

//Puerto dinamico
app.listen(process.env.PORT, () => {
    console.log(`Escuchando por por puerto http://localhost:${process.env.PORT}`)
})