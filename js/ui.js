import api from "./api.js";

const ui = {
  async prencherFormulario(pensamentoId) {
    const pensamento = await api.buscaPensamentoPorId(pensamentoId);
    document.querySelector("#pensamento-id").value = pensamento.id;
    document.querySelector("#pensamento-conteudo").value = pensamento.conteudo;
    document.querySelector("#pensamento-autoria").value = pensamento.autoria;
  },

  async excluirPensamento(pensamentoId) {
    await api.excluirPensamentoId(pensamentoId);
    ui.renderizarPensamentos();
  },

  async renderizarPensamentos() {
    const listaPensamentos = document.querySelector("#lista-pensamentos");
    const mensagemVazia = document.querySelector(".mensagem-vazia");
    try {
      listaPensamentos.innerHTML = "";

      const pensamentos = await api.buscarPensamentos();

      if (!pensamentos || pensamentos.length === 0) {
        mensagemVazia.classList.remove("hidden");
      } else {
        mensagemVazia.classList.add("hidden");
        pensamentos.forEach(ui.adicionarPensamentoNaLista);
      }
    } catch {
      alert("Erro ao renderizar pensamento");
    }
  },

  adicionarPensamentoNaLista(pensamento) {
    const listaPensamentos = document.querySelector("#lista-pensamentos");
    const li = document.createElement("li");
    li.setAttribute("data-id", pensamento.id);
    li.classList.add("li-pensamento");

    const iconeAspas = document.createElement("img");
    iconeAspas.src = "assets/imagens/aspas-azuis.png";
    iconeAspas.alt = "Aspas azuis";
    iconeAspas.classList.add("icone-aspas");

    const pensamentoConteudo = document.createElement("div");
    pensamentoConteudo.textContent = pensamento.conteudo;
    pensamentoConteudo.classList.add("pensamento-conteudo");

    const pensamentoAutoria = document.createElement("div");
    pensamentoAutoria.textContent = pensamento.autoria;
    pensamentoAutoria.classList.add("pensamento-autoria");

    const botaoEditar = document.createElement("button");
    botaoEditar.classList.add("botao-editar");
    botaoEditar.addEventListener("click", () =>
      ui.prencherFormulario(pensamento.id),
    );

    const iconeEditar = document.createElement("img");
    iconeEditar.src = "assets/imagens/icone-editar.png";
    iconeEditar.alt = "Editar";
    botaoEditar.appendChild(iconeEditar);

    const botaoDeletar = document.createElement("button");
    botaoDeletar.classList.add("botao-excluir");
    botaoDeletar.addEventListener("click", () =>
      ui.excluirPensamento(pensamento.id),
    );

    const iconeDeletar = document.createElement("img");
    iconeDeletar.src = "assets/imagens/icone-excluir.png";
    iconeDeletar.alt = "Excluir";
    botaoDeletar.appendChild(iconeDeletar);

    const icones = document.createElement("div");
    icones.classList.add("icones");
    icones.appendChild(botaoEditar);
    icones.appendChild(botaoDeletar);

    li.appendChild(iconeAspas);
    li.appendChild(pensamentoConteudo);
    li.appendChild(pensamentoAutoria);
    li.appendChild(icones);
    listaPensamentos.appendChild(li);
  },

  limparFormulario() {
    document.querySelector("#pensamento-form").reset();
  },
};
export default ui;
