const grid = document.querySelector('.grid');

const personagens = [
    'apolo',
    'hera',
    'herazeus',
    'oraculo',
    'oraculo1',
    'oraculo2',
    'parnaso',
    'pitia',
    'teatro',
    'vaso'
];

const criaElemento = (tag, className) => {
    const elemento = document.createElement(tag);
    elemento.className = className;
    return elemento;
}

let primeiraCarta = '';
let segundaCarta = '';

const checaFinal = () => {
    const cartasDesabilitada = document.querySelectorAll('.carta-desabilitada');

    if(cartasDesabilitada.length == 20){
        alert('Parabéns, você ganhou! Agradecemos por ter jogado nosso jogo!');
    }
}

const checaCartas = () => {
    const primeiroPersonagem = primeiraCarta.getAttribute('data-personagem');
    const segundoPersonagem = segundaCarta.getAttribute('data-personagem');

    if (primeiroPersonagem == segundoPersonagem){
        primeiraCarta.firstChild.classList.add('carta-desabilitada');
        segundaCarta.firstChild.classList.add('carta-desabilitada');

        primeiraCarta = '';
        segundaCarta = '';

        checaFinal();
    }
    else {
        setTimeout(() => {

            primeiraCarta.classList.remove('revela-carta');
            segundaCarta.classList.remove('revela-carta');

            primeiraCarta = '';
            segundaCarta = '';

        }, 650);
    }
}

const revelaCarta = ({target}) => {

    if(target.parentNode.className.includes('revela-carta')){
        return;
    }

    if(primeiraCarta == ''){
        target.parentNode.classList.add('revela-carta');
        primeiraCarta = target.parentNode;
    } else if(segundaCarta == ''){
        target.parentNode.classList.add('revela-carta');
        segundaCarta = target.parentNode;

        checaCartas();

    }
    
}

const criaCarta = (personagem) => {

    const card = criaElemento('div', 'card');
    const front = criaElemento('div', 'face front');
    const back = criaElemento('div', 'face back');

    front.style.backgroundImage = `url(../imagens/${personagem}.png)`;

    card.appendChild(front);
    card.appendChild(back);

    card.addEventListener('click', revelaCarta);

    card.setAttribute('data-personagem', personagem);

    return card;

}

const criaJogo = () => {

    const personagensDuplicados = [ ...personagens, ...personagens];

    const embaralha = personagensDuplicados.sort( () => Math.random() - 0.5 );

    personagensDuplicados.forEach((personagem) => {

        const card = criaCarta(personagem);
        grid.appendChild(card);

    });
}

criaJogo();