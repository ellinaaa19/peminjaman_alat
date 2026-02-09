const express = require("express");
const app = express();

const alatRoute = require("./routes/alatRoutes");
const userRoute = require("./routes/userroutes");
const peminjamanRoute= require("./routes/peminjamanRoutes");
const peminjamRoute = require("./routes/peminjamRoutes")


app.use(express.json());


app.use("/api/alat", alatRoute);
app.use("/api/users", userRoute);
app.use("/api/peminjaman", peminjamanRoute);
app.use("/api/peminjam", peminjamRoute)


app.listen(3000, () => {
    console.log("Server jalan di port 3000");
});
