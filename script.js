// Simulaçao para adcionar itens ao pedido
const botoesAdicionar = document.querySelectorAll('.Adicionar');

//seleciona a lista onde os itens serao exibidos
const listaPedido = document.getElementById('lista-pedidos');

// Seleciona o elemento que exibirá o valor total do pedido
const totalElemento =  document.getElementById('total');

//Variavel que armazena o total
let total = 0;

const switcher = document.querySelector('.btn');

// ✅ Função única para atualizar o ícone
function atualizarIcone() {
    if(document.body.classList.contains("dark-theme")){
        switcher.textContent = "🌙";
    } else{
        switcher.textContent = "☀️";
    }
}

// ✅ Define o estado inicial
atualizarIcone();

// Evento de clique
switcher.addEventListener('click', function(){
    document.body.classList.toggle('dark-theme');
    atualizarIcone();
});

botoesAdicionar.forEach((botao) => {
  botao.addEventListener("click", () => {

      const produto = botao.parentElement;

      const nome = produto.querySelector("h3").textContent;

      const preco = parseFloat(
        produto.querySelector('.preco')
        .textContent.replace("R$", "")
      );

      const itemPedido = document.createElement('li');
      itemPedido.textContent = `${nome} - R$ ${preco.toFixed(2)}`;

      listaPedido.appendChild(itemPedido);

      total += preco;

      totalElemento.textContent = `Total: R$ ${total.toFixed(2)}`;
  });
});

const botaoFinalizarPedido = document.getElementById("Finalizar-pedido");

botaoFinalizarPedido.addEventListener("click", () =>{
    alert("Pedido finalizado " + totalElemento.textContent);
    total = 0;
    totalElemento.textContent = `Total: R$ ${total.toFixed(2)}`;
});