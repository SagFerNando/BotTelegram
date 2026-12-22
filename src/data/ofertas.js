const supabase = require("./supabase");

async function obtenerOfertasActivas() {
  const { data, error } = await supabase
    .from("globales")
    .select("*")
    .eq("tipo", "oferta")
    .eq("activa", true);

  if (error) throw error;
  return data || [];
}

async function desactivarOferta(id) {
  const { error } = await supabase
    .from("globales")
    .update({
      activa: false,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) throw error;
  return true;
}

module.exports = {
  obtenerOfertasActivas,
  desactivarOferta,
};
