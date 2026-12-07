// Carrega produtos salvos no navegador ou cria uma lista inicial
let produtos = JSON.parse(localStorage.getItem('meusProdutos')) || [
  { nome: 'Betoneira 400L', tipo: 'Aluguel (Diária)', preco: 80 },
  { nome: 'Parafusadeira sem fio', tipo: 'Venda', preco: 250 }
];

function mostrarProdutos() {
  const vitrine = document.getElementById('vitrine');
  vitrine.innerHTML = '';

  produtos.forEach((item) => {
    vitrine.innerHTML += `
      <div class="card">
        <span class="tag">${item.tipo}</span>
        <h3>${item.nome}</h3>
        <p class="preco">R$ ${item.preco.toFixed(2)}</p>
        <button onclick="simularNegocio('${item.nome}', ${item.preco}, '${item.tipo}')">
          ${item.tipo === 'Venda' ? 'Comprar' : 'Alugar'}
        </button>
      </div>
    `;
  });
}

function adicionarProduto() {
  const nome = document.getElementById('nome').value;
  const tipo = document.getElementById('tipo').value;
  const preco = parseFloat(document.getElementById('preco').value);

  if (!nome || isNaN(preco) || preco <= 0) {
    alert('Preencha o nome e um valor válido!');
    return;
  }

  produtos.push({ nome, tipo, preco });
  localStorage.setItem('meusProdutos', JSON.stringify(produtos));

  document.getElementById('nome').value = '';
  document.getElementById('preco').value = '';
  mostrarProdutos();
}

function simularNegocio(nome, preco, tipo) {
  let dias = 1;
  if (tipo.includes('Aluguel')) {
    dias = parseInt(prompt(`Quantos dias deseja alugar "${nome}"?`, '1'));
    if (isNaN(dias) || dias <= 0) return;
  }

  const total = preco * dias;
  const suaTaxa = total * 0.10;
  const repasseLojista = total - suaTaxa;

  alert(
    `Resumo do Pedido:\n` +
    `Item: ${nome} (${dias}x)\n` +
    `Total pago pelo cliente: R$ ${total.toFixed(2)}\n` +
    `Sua comissão (10%): R$ ${suaTaxa.toFixed(2)}\n` +
    `Valor do comerciante: R$ ${repasseLojista.toFixed(2)}`
  );
}

// Inicia a vitrine ao abrir a página
mostrarProdutos();
