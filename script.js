// Carregar os produtos do JSON
fetch("produtos.json")
  .then(response => response.json())
  .then(produtos => {
    const container = document.getElementById("produtos");

    produtos.forEach(produto => {
      const card = document.createElement("div");
      card.classList.add("produto");

      card.innerHTML = `
        <img src="imagens/${produto.imagem}" alt="${produto.nome}">
        <h2>${produto.nome}</h2>
        <p>${produto.descricao}</p>
        <p><strong>R$ ${produto.preco.toFixed(2)}</strong></p>
        <button>Comprar</button>
      `;

      card.querySelector("button").addEventListener("click", () => {
        alert(`Você comprou: ${produto.nome}`);
      });

      container.appendChild(card);
    });
  })
  .catch(error => console.error("Erro ao carregar produtos:", error));
