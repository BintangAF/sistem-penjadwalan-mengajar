const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

const adminRoutes = require("./routes/adminRoutes");
const akunRoutes = require("./routes/akunRoutes");
const guruRoutes = require("./routes/guruRoutes");
const jadwalPelajaranRoutes = require("./routes/jadwalPelajaranRoutes");
const jurusanRoutes = require("./routes/jurusanRoutes");
const kelasJurusanRoutes = require("./routes/kelasJurusanRoutes");
const labJurusanRoutes = require("./routes/labJurusanRoutes");
const mapelRoutes = require("./routes/mapelRoutes");
const ruanganRoutes = require("./routes/ruanganRoutes");
const roleRoutes = require("./routes/roleRoutes");
const siswaRoutes = require("./routes/siswaRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json()); // untuk membaca body dari request JSON

// Routes
app.use("/api/admin", adminRoutes);
app.use("/api/akun", akunRoutes);
app.use("/api/guru", guruRoutes);
app.use("/api/jadwal", jadwalPelajaranRoutes);
app.use("/api/jurusan", jurusanRoutes);
app.use("/api/kelas", kelasJurusanRoutes);
app.use("/api/lab", labJurusanRoutes);
app.use("/api/mapel", mapelRoutes);
app.use("/api/role", roleRoutes);
app.use("/api/ruangan", ruanganRoutes);
app.use("/api/siswa", siswaRoutes);

// test routes
app.get("/", (req, res) => {
  res.send("API Express.js dengan MySQL berhasil");
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
