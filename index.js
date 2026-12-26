const http = require("http");
const TeleBot = require("telebot");
const CONFIG = require("./src/config/config");
const supabase = require("./src/data/supabase");
const { iniciarMantenimiento } = require("./src/services/programado");

const bot = new TeleBot({
  token: CONFIG.TELEGRAM_TOKEN,
});

async function probarSupabase() {
  const { data, error } = await supabase.from("usuarios").select("*").limit(1);

  if (error) {
    console.error("Error conectando con Supabase:");
    console.error(error);
    return;
  }

  console.log("Supabase conectado correctamente.");
}

probarSupabase();

// Cargar handlers
require("./src/handlers/users")(bot);
require("./src/handlers/admin")(bot);

// Iniciar bot
iniciarMantenimiento(bot);
bot.start();

console.log("🤖 Bot iniciado correctamente...");

// Servidor HTTP para que Render detecte el puerto y no marque Timed Out
const PORT = process.env.PORT || 3000;

http
  .createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Bot activo");
  })
  .listen(PORT, "0.0.0.0", () => {
    console.log(`Servidor HTTP escuchando en el puerto ${PORT}`);
  });
