import { useState } from "react";

export default function FormularioBoard({ alto, ancho, onChange}) {
  const [filas, setFilas] = useState(alto);
  const [columnas, setColumnas] = useState(ancho);

  return (
    <form>
      <label>
        {" "}
        Filas:
        <input
          type="number"
          value={filas}
          onChange={(e) => setFilas(e.target.value)}
        />{" "}
      </label>
      <label>
        {" "}
        Columnas:{" "}
        <input
          type="number"
          value={columnas}
          onChange={(e) => setColumnas(e.target.value)}
        />{" "}
      </label>
      <button
        type="button"
        onClick={() =>
          onChange({ alto: parseInt(filas), ancho: parseInt(columnas) })
        }
      >
        Enviar
      </button>
    </form>
  );
}