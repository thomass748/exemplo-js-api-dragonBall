const form = document.getElementById('form-busca');
const campoNome = document.getElementById('nome');
const status = document.getElementById('status');
const resultado = document.getElementById('resultado');

function criarCard(personagem) {
  const card = document.createElement('article');
  card.className = 'card';

  const imagem = document.createElement('img');
  imagem.src = personagem.image;
  imagem.alt = personagem.name;

  const nome = document.createElement('h2');
  nome.textContent = personagem.name;

  const raca = document.createElement('p');
  raca.textContent = `Raça: ${personagem.race}`;

  const ki = document.createElement('p');
  ki.textContent = `Ki: ${personagem.ki}`;

  card.append(imagem, nome, raca, ki);
  resultado.appendChild(card);
}

form.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  const termo = campoNome.value.trim();
  resultado.replaceChildren();
  if (!termo) {
    status.textContent = 'Digite um nome.';
    return;
  }
  const url = 'https://dragonball-api.com/api/characters';
  status.textContent = 'Buscando personagens...';
  try {
    const resposta = await axios.get(url, {
      params: { name: termo }
    });
    const personagens = resposta.data;
    if (personagens.length === 0) {
      status.textContent = 'Nenhum personagem encontrado.';
      return;
    }
    personagens.forEach(criarCard);
    status.textContent = `${personagens.length} resultado(s).`;
  } catch (erro) {
    console.error(erro);
    status.textContent = 'Não foi possível realizar a consulta.';
  }
});
