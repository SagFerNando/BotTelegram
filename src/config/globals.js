const supabase = require("../data/supabase");

async function getNegocio() {
  const { data, error } = await supabase.from("globales").select("*");

  if (error) {
    throw error;
  }

  // Buscamos cada registro por su clave
  const mensual = data.find((item) => item.clave === "mensual");
  const primerMes = data.find((item) => item.clave === "primerMes");
  const masMeses = data.find((item) => item.clave === "masMeses");

  return {
    precios: {
      mensual: {
        mxn: Number(mensual?.precio_mxn),
        usd: Number(mensual?.precio_usd),
        dias: Number(mensual?.dias),
      },
    },
    ofertas: {
      primerMes: {
        activa: Boolean(primerMes?.activa),
        descuento: Number(primerMes?.descuento_porcentaje),
        mxn: Number(primerMes?.precio_mxn),
        usd: Number(primerMes?.precio_usd),
        dias: Number(primerMes?.dias),
        descripcion: primerMes?.descripcion ?? "",
        vigencia: "Valido hasta " + primerMes?.vigencia_fin ?? "",
      },
      masMeses: {
        activa: Boolean(masMeses?.activa),
        descuento: Number(masMeses?.descuento_porcentaje),
        mxn: Number(masMeses?.precio_mxn),
        usd: Number(masMeses?.precio_usd),
        dias: Number(masMeses?.dias),
        descripcion: masMeses?.descripcion ?? "",
        vigencia: "Valido hasta " + masMeses?.vigencia_fin ?? "",
      },
    },
  };
}

module.exports = { getNegocio };
