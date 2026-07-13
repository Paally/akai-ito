/*=========================================
            ELEMENTOS
=========================================*/

const startScreen = document.getElementById("startScreen");

const finalScreen = document.getElementById("finalScreen");

const startBtn = document.getElementById("startBtn");

const flash = document.getElementById("flash");

const music = document.getElementById("music");

const whoosh = document.getElementById("whoosh");

const musicBtn = document.getElementById("musicBtn");

const typedText = document.getElementById("typedText");

const cursor = document.getElementById("cursor");

const sky = document.getElementById("sky");

/*=========================================
              TEXTO
=========================================*/

const carta = `Existe uma antiga lenda japonesa chamada Akai Ito, o Fio Vermelho do Destino.
Dizem que, desde o nascimento, duas almas destinadas são ligadas por um fio invisível, uma conexão capaz de atravessar o tempo, a distância e os caminhos mais improváveis. Ele pode se esticar, se embaraçar ou parecer perdido, mas jamais se rompe. Entre bilhões de pessoas no mundo, talvez o destino tenha uma forma única de unir aqueles que precisam se encontrar. Ele não promete uma jornada perfeita, mas promete que duas almas destinadas sempre encontrarão o caminho de volta uma para a outra. Porque algumas conexões não precisam ser explicadas… Elas apenas existem.
E, se um dia me perguntarem qual foi o maior presente que o destino me deu, minha resposta será sempre a mesma:    VOCÊ ! Te Amo ❤️`;

/*=========================================
            BOTÃO INICIAL
=========================================*/

startBtn.addEventListener("click", iniciarHistoria);

function iniciarHistoria(){

    if(whoosh){

        whoosh.currentTime = 0;
        whoosh.play().catch(()=>{});

    }

    flash.classList.add("flashAnimation");

    setTimeout(()=>{

        startScreen.style.opacity="0";
        startScreen.style.pointerEvents="none";

        finalScreen.classList.add("showFinal");

        iniciarTexto();

        iniciarMusica();

    },700);

}

/*=========================================
                MÚSICA
=========================================*/

function iniciarMusica(){

    music.volume=.45;

    music.play().catch(()=>{

        musicBtn.innerHTML="▶";

    });

    musicBtn.innerHTML="❚❚";

}

musicBtn.addEventListener("click",()=>{

    if(music.paused){

        music.play();

        musicBtn.innerHTML="❚❚";

    }else{

        music.pause();

        musicBtn.innerHTML="▶";

    }

});

/*=========================================
            MÁQUINA DE ESCREVER
=========================================*/

let indice=0;

let escrevendo=false;

function iniciarTexto(){

    if(escrevendo) return;

    escrevendo=true;

    escrever();

}

function escrever(){

    if(indice<carta.length){

        typedText.innerHTML+=carta.charAt(indice);

        indice++;

        setTimeout(escrever,76);

    }else{

        cursor.style.display="none";

    }

}

/*=========================================
            CURSOR
=========================================*/

setInterval(()=>{

    cursor.style.opacity=

    cursor.style.opacity=="0"

    ?1

    :0;

},550);

/*=========================================
        COMETAS ALEATÓRIOS
=========================================*/

function criarCometa(){

    const estrela=document.createElement("div");

    estrela.className="shooting-star";

    const topo=Math.random()*40;

    const esquerda=-250;

    const largura=120+Math.random()*180;

    const duracao=2500+Math.random()*2500;

    estrela.style.width=largura+"px";

    estrela.style.left=esquerda+"px";

    estrela.style.top=topo+"%";

    sky.appendChild(estrela);

    estrela.animate(

    [

        {

            transform:"translate(0,0) rotate(25deg)",

            opacity:0

        },

        {

            opacity:1,

            offset:.08

        },

        {

            opacity:.9,

            offset:.25

        },

        {

            transform:"translate(2200px,1200px) rotate(25deg)",

            opacity:0

        }

    ],

    {

        duration:duracao,

        easing:"linear"

    });

    setTimeout(()=>{

        estrela.remove();

    },duracao);

}

/*=========================================
        CHUVA DE COMETAS
=========================================*/

setInterval(()=>{

    criarCometa();

},1800);

/*=========================================
        PRIMEIROS COMETAS
=========================================*/

for(let i=0;i<5;i++){

    setTimeout(()=>{

        criarCometa();

    },i*700);

}

/*=========================================
        PRIMEIROS COMETAS
=========================================*/

for(let i=0;i<5;i++){

    setTimeout(()=>{

        criarCometa();

    },i*700);

}