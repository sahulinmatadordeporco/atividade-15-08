// App.jsx
import React from "react";
import { Saudacao } from "./componentes/Saudacao";
import { CartaoUsuario } from "./componentes/CartaoUsuario";
import { ListaDeTarefas } from "./componentes/ListaDeTarefas";
import { Alerta } from "./componentes/Alerta";
import { Perfil } from "./componentes/Perfil";

export default function App() {
  const tarefas = ["Estudar React", "Fazer exercícios", "Beber água"];

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
      {/* Exercício 1 */}
      <Saudacao nome="Thomas" />

      {/* Exercício 2 */}
      <CartaoUsuario nome="Maria Silva" email="maria@email.com" cargo="Desenvolvedora" />
      <CartaoUsuario nome="João Souza" email="joao@email.com" cargo="Designer" />

      {/* Exercício 3 */}
      <ListaDeTarefas tarefas={tarefas} />

      {/* Exercício 4 */}
      <Alerta mensagem="Operação realizada com sucesso!" ehErro={false} />
      <Alerta mensagem="Ocorreu um erro ao processar." ehErro={true} />

      {/* Exercício 5 */}
      <Perfil nome="Ana" idade={28} />
      <Perfil />
    </div>
  );
}
