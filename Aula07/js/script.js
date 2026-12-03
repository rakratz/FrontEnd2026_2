// Títulos das publicações que serão adicionadas à página.
const titulos = [
    "Aprendendo HTML semântico",
    "Organizando a página com CSS Grid",
    "Criando botões com JavaScript"
];

// Busca a área dos posts extras e os dois botões pelo id.
const areaPosts = document.getElementById("outros-posts");
const botaoMostrar = document.getElementById("mostrar-posts");
const botaoOcultar = document.getElementById("ocultar-posts");

function mostrarPosts(indice) {
    // Caso base: se o índice chegou ao fim do array, a função para.
    if (indice >= titulos.length) {
        return;
    }

    // Cria um article e aplica a classe .post do CSS.
    const post = document.createElement("article");
    post.className = "post";

    // Cria o h3 e insere o título da posição atual.
    const titulo = document.createElement("h3");
    titulo.textContent = titulos[indice];

    // Coloca o h3 dentro do article e o article na página.
    post.appendChild(titulo);
    areaPosts.appendChild(post);

    // Chamada recursiva: a função chama a si mesma com o próximo índice.
    mostrarPosts(indice + 1);
}

botaoMostrar.addEventListener("click", function () {
    // Limpa a área primeiro para evitar posts duplicados.
    areaPosts.textContent = "";

    // Começa pelo primeiro título, que está no índice zero.
    mostrarPosts(0);
});

botaoOcultar.addEventListener("click", function () {
    // Remove os posts extras da área reservada para eles.
    areaPosts.textContent = "";
});
