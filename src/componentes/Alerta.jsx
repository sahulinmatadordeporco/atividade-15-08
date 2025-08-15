export function Alerta({ mensagem, ehErro }) {
    const estilo = {
      color: ehErro ? "red" : "green",
      fontWeight: "bold"
    };
    return <p style={estilo}>{mensagem}</p>;
  }
  