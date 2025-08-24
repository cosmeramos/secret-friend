//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
let amigos = [];

const inputAmigo = document.getElementById('amigo');
const listaAmigos = document.getElementById('listaAmigos');
const resultadoSorteio = document.getElementById('resultado');

function adicionarAmigo() {
    const nome = inputAmigo.value.trim();

    if (nome === '') {
        alert('Por favor, digite um nome válido!');
        return;
    }

    if (amigos.includes(nome)) {
        alert('Este nome já está na lista!');
        return;
    }

    amigos.push(nome);

    inputAmigo.value = '';

    atualizarLista();
}

function atualizarLista() {
    listaAmigos.innerHTML = '';
    amigos.forEach(amigo => {
        const item = document.createElement('li');
        item.textContent = amigo;
        item.className = 'amigo-item';
        listaAmigos.appendChild(item);
    });
}

function sortearAmigo() {
    if (amigos.length < 2) {
        alert('Adicione pelo menos 2 amigos para fazer o sorteio!');
        return;
    }

    resultadoSorteio.innerHTML = '';

    embaralhar(amigos);

    for (let i = 0; i < amigos.length; i++) {
        const amigoSorteado = amigos[i];
        const amigoSecreto = (i === amigos.length - 1) ? amigos[0] : amigos[i + 1];

        const itemResultado = document.createElement('li');
        itemResultado.textContent = `${amigoSorteado} -> ${amigoSecreto}`;
        resultadoSorteio.appendChild(itemResultado);
    }
}

function embaralhar(lista) {
    for (let i = lista.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [lista[i], lista[j]] = [lista[j], lista[i]];
    }
}

function reiniciar() {
    amigos = [];
    listaAmigos.innerHTML = '';
    resultadoSorteio.innerHTML = '';
    inputAmigo.value = '';
}