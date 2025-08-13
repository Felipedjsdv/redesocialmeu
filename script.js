
async function carregarFeed() {
  const res = await fetch("http://localhost:3000/posts");
  const posts = await res.json();
  const container = document.getElementById("lista-posts");
  container.innerHTML = "";
  posts.forEach(post => {
    const div = document.createElement("div");
    div.className = "post";
    div.innerHTML = `
      <img src="https://i.pravatar.cc/40?img=${post.usuario_id}" class="perfil" />
      <h3>${post.nome}</h3>
      <p>${post.conteudo}</p>
      <div class="curtida">${post.curtidas || 0} curtidas ❤️</div>
    `;
    container.appendChild(div);
  });
}

document.getElementById("novaPostagem").addEventListener("submit", async (e) => {
  e.preventDefault();
  const conteudo = document.getElementById("mensagem").value;
  await fetch("http://localhost:3000/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ usuario_id: 1, conteudo })
  });
  document.getElementById("mensagem").value = "";
  carregarFeed();
});

window.onload = () => {
  carregarFeed();
};
