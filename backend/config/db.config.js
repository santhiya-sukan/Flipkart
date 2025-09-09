module.exports = {
  HOST: "localhost",
  USER: "root",
  PASSWORD: "root",   // 🔹 put your MySQL root password
  DB: "flipkartdb",           // 🔹 database name (we’ll create soon)
  dialect: "mysql",
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
};
