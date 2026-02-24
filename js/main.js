import ui from "./ui.js";
import api from "./api.js";

document.addEventListener("DOMContentLoaded", () => {
  ui.renderizarPensamentos();

  const formularioPensamento = document.querySelector("#pensamento-form");
  formularioPensamento.addEventListener(
    "submit",
    manipularSubimissaoFormulario,
  );

  const btnCancelar = document.querySelector("#botao-cancelar");
  btnCancelar.addEventListener("click", manipularCancelamento);
});

async function manipularSubimissaoFormulario(event) {
  event.preventDefault();
  const id = document.querySelector("#pensamento-id").value;
  const conteudo = document.querySelector("#pensamento-conteudo").value.trim();
  const autoria = document.querySelector("#pensamento-autoria").value.trim();

  try {
    if (id) {
      await api.editarPensamentoPorId({ id, conteudo, autoria });
    } else {
      await api.salvarPensamento({ conteudo, autoria });
    }

    ui.renderizarPensamentos();
  } catch {
    alert("erro ao salvar pensamento");
  }
}

function manipularCancelamento() {
  ui.limparFormulario();
}
