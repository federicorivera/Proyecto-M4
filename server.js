import app from "./app.js";
import sequelize from "./database/connection.js";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 3000;

const server = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ force: false });

    app.listen(PORT, () => {
      console.log(`\n${"-".repeat(40)}`);
      console.log("Conexión exitosas ✅");
      console.log(`SERVIDOR EN: http://localhost:${PORT}`);
      console.log("RUTAS PARA USAR EN INSOMNIA:");
      console.log(`   POST:   /api/users/register`);
      console.log(`   POST:   /api/users/login`);
      console.log(`   GET:    /api/users/profile`);
      console.log(`   PUT:    /api/users/update`);
      console.log(`   DELETE: /api/users/delete`);
      console.log(`${"-".repeat(40)}`);
    });
  } catch (error) {
    console.error("❌ Error al conectar con la base de datos:", error.message);
    process.exit(1);
  }
};

// Ejecutamos
server();
