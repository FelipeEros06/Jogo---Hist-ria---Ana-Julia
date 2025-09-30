const quiz = [
    {
        pergunta: "1 - Qual era a principal função do Oráculo de Delfos na Grécia Antiga?",
        alternativas: {
            a: "Ensinar filosofia aos jovens",
            b: "Prever o futuro e dar conselhos aos reis",
            c: "Organizar competições esportivas",
            d: "Registrar tributos e impostos"
        },
        alternativaCorreta: "b"
    },
{
        pergunta: "2 - A qual deus o Oráculo de Delfos era dedicado?",
        alternativas: {
            a: "Zeus",
            b: "Atena",
            c: "Apolo",
            d: "Ártemis"
        },
        alternativaCorreta: "c"
    },
    {
        pergunta: "3 - Delfos ficava aos pés de qual monte sagrado?",
        alternativas: {
            a: "Monte Olimpo",
            b: "Monte Parnaso",
            c: "Monte Etna",
            d: "Monte Athos"
        },
        alternativaCorreta: "b"
    },
    {
        pergunta: "4 - Que evento cultural e esportivo tinha ligação com Delfos?",
        alternativas: {
            a: "Jogos Olímpicos",
            b: "Festival de Dionísio",
            c: "Jogos Píticos",
            d: "Panateneias"
        },
        alternativaCorreta: "c"
    },
    {
        pergunta: "5 - Qual era o nome da sacerdotisa que transmitia as respostas do Oráculo?",
        alternativas: {
            a: "Pitônia",
            b: "Pítia",
            c: "Delfina",
            d: "Afrodite"
        },
        alternativaCorreta: "b"
    },
    {
        // pergunta: "6 - Qual símbolo era associado ao Oráculo de Delfos?",
        // alternativas: {
        //     a: "Serpente",
        //     b: "Coruja",
        //     c: "Leão",
        //     d: "Cavalo"
        pergunta: "6 - De onde vinham os transes que possibilitavam a revelações feitas pelas profetisas?",
        alternativas: {
            a: "De vapores com supostos poderes proféticos",
            b: "De um coro musical",
            c: "Dos fumos sagrados obtidos no alto do monte Parnaso",
            d: "Da fermentação natural de pães muito consumidos pelas pitonisas"
        },
        alternativaCorreta: "a"
    },
    {
        pergunta: "7 - Na Grécia Antiga, Delfos era reconhecida como um...",
        alternativas: {
            a: "...importante centro comercial",
            b: "...lugar precursor da filosofia",
            c: "...mundo religioso",
            d: "...local promissor militarmente"
        },
        alternativaCorreta: "c"
    },
    {
        pergunta: "8 - Qual o nome do porto que possibilitava o acesso a Delfos?",
        alternativas: {
            a: "Kirrha",
            b: "Cirra",
            c: "Ateninhas",
            d: "Creta"
        },
        alternativaCorreta: "a"
    },
    {
        pergunta: "9 - Qual foi um dos motivos para a eclosão da primeira Guerra Sagrada?",
        alternativas: {
            a: "Hegemonia de Esparta",
            b: "Cirra cobrando impostos abusivos dos peregrinos que viajavam para consultar o Oráculo de Delfos",
            c: "Atenas pretendia tornar o Oráculo um templo para Atena",
            d: "Os cidadãos pretendiam tomar as cidades ao redor"
        },
        alternativaCorreta: "b"
    },
    {
        pergunta: "10 - Por que Delfos era considerado o umbigo do mundo na mitologia grega?",  
        alternativas: {  
            a: "Porque ficava no centro da Grécia",  
            b: "Porque foi onde ocorreu a primeira Guerra Sagrada",  
            c: "Porque Zeus teria soltado duas águias de pontos opostos do mundo e elas se encontraram em Delfos",  
            d: "Porque era o local de nascimento de Apolo"  
        },  
        alternativaCorreta: "c"
    }
];

const containerQuiz = document.getElementById('quiz');
const btnProxima = document.getElementById('proxima');
const btnVer = document.getElementById('ver_resultado');
const containerResult = document.getElementById('resultado');
const btnRetorna = document.getElementById('retorna');

let pgtAtualTela = 0;
const altUser = {};

//função exibir a pergunta atual
function mostraPergunta() {
    const pgtAtual = quiz[pgtAtualTela];
    const altHtml = [];

    for (const letra in pgtAtual.alternativas) {
        altHtml.push(
            `<label>
                <input type="radio" name="pergunta" value="${letra}">
                ${pgtAtual.alternativas[letra]}
            </label>`
        );
    }
    
    //renderiza a pergunta e as opções
    containerQuiz.innerHTML = 
        `<div class="pergunta">${pgtAtual.pergunta}</div>
        <div class="alternativas">${altHtml.join('')}</div>`;

    //atualiza o estado dos botões
    if (pgtAtualTela === quiz.length - 1) {
        btnProxima.classList.add('hidden');
        btnVer.classList.remove('hidden');
    } else {
        btnProxima.classList.remove('hidden');
        btnVer.classList.add('hidden');
    }
}

//função para avançar para a próxima pergunta
function proxPergunta() {
    //salva a resposta do usuário
    const pgtInput = containerQuiz.querySelector('input[name="pergunta"]:checked');
    if (pgtInput) {
        altUser[pgtAtualTela] = pgtInput.value;
    } else {
        alert("Por favor, selecione uma opção antes de continuar.");
        return;
    }

    pgtAtualTela++;
    if (pgtAtualTela < quiz.length) {
        mostraPergunta();
    }
}

//função para mostrar os resultados
function mostraResultado() {
    let pontuacao = 0;
    quiz.forEach((pergunta, Tela) => {
        if (altUser[Tela] === pergunta.alternativaCorreta) {
            pontuacao++;
        }
    });

    containerResult.innerHTML = `Você acertou ${pontuacao} de ${quiz.length} perguntas!`;
    containerResult.classList.remove('resultado_hidden');

    if (pontuacao > 5) {
        //redireciona o jogador para a tela de vitória
        setTimeout(() => {
            window.location.href = "tela_respostas.html";
        }, 1000); //= 1 segundo
    }
    else{
        btnVer.classList.add('hidden');
        btnRetorna.classList.remove('hidden');
    }

}

btnRetorna.addEventListener('click', () => {
window.location.href = "index.html";
});

//inicia o quiz
mostraPergunta();

btnProxima.addEventListener('click', proxPergunta);

btnVer.addEventListener('click', () => {
//salva a resposta da última pergunta, pois proxPergunta  não foi chamada
const pgtInput = containerQuiz.querySelector('input[name="pergunta"]:checked');
if (pgtInput) {
    altUser[pgtAtualTela] = pgtInput.value;
} else {
    alert("Por favor, selecione uma opção antes de ver o resultado.");
    return;
}

//chama a função para mostrar o resultado
mostraResultado();
});