// ==========================================
// PROVADOR VIRTUAL - ETAPA 1
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const btnAbrirProvador = document.getElementById("btnAbrirProvador");
    const modalCadastro = document.getElementById("modalCadastro");

    const imagemProvadorVirtual = document.getElementById('imagemProvadorVirtual');

    const btnFecharCadastro = document.getElementById("btnFecharCadastro");


    
 // ---------------------------------------------------------
// FUNÇÃO: obter imagem da cor atualmente selecionada
// ---------------------------------------------------------
function obterImagemAtualProvador() {

    // Imagem principal do produto como fallback
    let imagem = '@Model.Imagem';

    // Verifica se existe uma cor selecionada
    if (corSelecionada &&
        typeof imagensPorCor !== 'undefined') {

        const dadosCor = imagensPorCor[corSelecionada];

        // Se a cor possui uma imagem principal
        if (dadosCor && dadosCor.Principal) {

            imagem = dadosCor.Principal;
        }

        // Se não houver principal, tenta a primeira imagem da galeria
        else if (
            dadosCor &&
            dadosCor.Imagens &&
            dadosCor.Imagens.length > 0
        ) {

            imagem = dadosCor.Imagens[0];
        }
    }

    return imagem;
}

    console.log("Botão:", btnAbrirProvador);
    console.log("Modal:", modalCadastro);

 // ==========================================
// Abrir o modal do provador virtual
// ==========================================
    btnAbrirProvador?.addEventListener("click", function () {

        console.log("Abrindo modal...");
        // Descobre a imagem correspondente à cor selecionada
        const imagemAtual = obterImagemAtualProvador();

        // Atualiza a imagem do Provador
        if (imagemProvadorVirtual) {
            imagemProvadorVirtual.src = imagemAtual;
        }

        modalCadastro.classList.add("ativo");

    });

    btnFecharCadastro?.addEventListener("click", function () {

        modalCadastro.classList.remove("ativo");

    });

    modalCadastro?.addEventListener("click", function (e) {

        if (e.target === modalCadastro) {

            modalCadastro.classList.remove("ativo");

        }

    });

});

// ==========================================
// Seleção Masculino/Feminino
// ==========================================
const btnMasc =
document.getElementById("btnGeneroMasculino");

const btnFem =
document.getElementById("btnGeneroFeminino");

btnMasc?.addEventListener("click",()=>{

btnMasc.classList.add("ativo");

btnFem.classList.remove("ativo");

});

btnFem?.addEventListener("click",()=>{

btnFem.classList.add("ativo");

btnMasc.classList.remove("ativo");

});

// ==========================================
// Tooltip
// ==========================================
const infoIdade =
document.getElementById("infoIdade");

const tooltip =
document.getElementById("tooltipIdade");

infoIdade?.addEventListener("mouseenter",()=>{

tooltip.classList.add("ativo");

});

infoIdade?.addEventListener("mouseleave",()=>{

tooltip.classList.remove("ativo");

});

// ==========================================
// DADOS DO PROVADOR
// ==========================================

const dadosProvador = {

    sexo: null,

    altura: null,

    peso: null,

    idade: null,

    imc: null,

    torax: 0,

    cintura: 0,

    quadril: 0,

    tamanhoSugerido: null

};

window.dadosProvador = dadosProvador;

// =========================================================
// ATUALIZA MEDIDAS NO ESPELHO INTELIGENTE
// =========================================================

function atualizarMedidasEspelho() {

    if (!window.dadosProvador) {
        return;
    }

    const dados = window.dadosProvador;

    const valorTorax = document.getElementById("valorTorax");
    const valorCintura = document.getElementById("valorCintura");
    const valorQuadril = document.getElementById("valorQuadril");

    if (valorTorax) {
        valorTorax.textContent =
            dados.torax ? `${dados.torax} cm` : "—";
    }

    if (valorCintura) {
        valorCintura.textContent =
            dados.cintura ? `${dados.cintura} cm` : "—";
    }

    if (valorQuadril) {
        valorQuadril.textContent =
            dados.quadril ? `${dados.quadril} cm` : "—";
    }
}

console.log("Dados do provador inicializados:", dadosProvador);

// ==========================================
// Habilitar Próximo
// ==========================================
const altura =
document.getElementById("alturaProvador");

const peso =
document.getElementById("pesoProvador");

const idade =
document.getElementById("idadeProvador");

const btnProximo =
document.getElementById("btnProximoProvador");

function validarCadastro(){

const ok =

altura.value>=100 &&
altura.value<=250 &&

peso.value>=30 &&
peso.value<=300 &&

idade.value>=10 &&
idade.value<=120;

btnProximo.disabled=!ok;

}

altura?.addEventListener("input",validarCadastro);
peso?.addEventListener("input",validarCadastro);
idade?.addEventListener("input",validarCadastro);

// ==========================================
// PROVADOR VIRTUAL - ETAPA 2
// Abrir o Modal Avatar
// ==========================================
const modalAvatar =
document.getElementById("modalAvatar");

const btnVoltarCadastro =
document.getElementById("btnVoltarCadastro");

// ==========================================
// PRÓXIMO - SALVAR DADOS DO CLIENTE
// ==========================================

btnProximo?.addEventListener("click", () => {

    // --------------------------------------
    // SEXO
    // --------------------------------------

    if (btnMasc?.classList.contains("ativo")) {

        dadosProvador.sexo = "masculino";

    }
    else if (btnFem?.classList.contains("ativo")) {

        dadosProvador.sexo = "feminino";

    }
    else {

        dadosProvador.sexo = null;

    }


    // --------------------------------------
    // ALTURA
    // --------------------------------------

    dadosProvador.altura =
        Number(altura.value);


    // --------------------------------------
    // PESO
    // --------------------------------------

    dadosProvador.peso =
        Number(peso.value);


    // --------------------------------------
    // IDADE
    // --------------------------------------

    dadosProvador.idade =
        Number(idade.value);


    // --------------------------------------
    // IMC
    // --------------------------------------

    if (
        dadosProvador.altura > 0 &&
        dadosProvador.peso > 0
    ) {

        const alturaMetros =
            dadosProvador.altura / 100;

        dadosProvador.imc =
            dadosProvador.peso /
            (alturaMetros * alturaMetros);

        dadosProvador.imc =
            Number(
                dadosProvador.imc.toFixed(2)
            );

    }


    // --------------------------------------
    // MOSTRAR NO CONSOLE
    // --------------------------------------

    console.log(
        "================================"
    );

    console.log(
        "DADOS DO PROVADOR"
    );

    console.log(
        "Sexo:",
        dadosProvador.sexo
    );

    console.log(
        "Altura:",
        dadosProvador.altura,
        "cm"
    );

    console.log(
        "Peso:",
        dadosProvador.peso,
        "kg"
    );

    console.log(
        "Idade:",
        dadosProvador.idade,
        "anos"
    );

    console.log(
        "IMC:",
        dadosProvador.imc
    );

    console.log(
        "================================"
    );


    // --------------------------------------
    // ABRIR AVATAR
    // --------------------------------------

    modalCadastro.classList.remove("ativo");

    modalAvatar.classList.add("ativo");

    window.inicializarAvatar?.();

    console.log("DADOS DO PROVADOR AO ABRIR ESPELHO:", window.dadosProvador);

    atualizarMedidasEspelho();

});

// ==========================================
// Voltar
// ==========================================
btnVoltarCadastro?.addEventListener("click",()=>{

    modalAvatar.classList.remove("ativo");

    modalCadastro.classList.add("ativo");

});

// ==========================================
// Fechar
// ==========================================
document
.getElementById("btnFecharAvatar")
?.addEventListener("click",()=>{

    modalAvatar.classList.remove("ativo");

});

// ==========================================
// EDITAR MEDIDAS
// Abrir e carregar medidas salvas
// ==========================================

const btnEditarMedidas =
    document.getElementById("btnEditarMedidas");

const modalMedidas =
    document.getElementById("modalMedidas");


btnEditarMedidas?.addEventListener("click", async () => {

    if (!modalMedidas) {

        console.warn(
            "Modal de medidas não encontrado."
        );

        return;
    }


    // -----------------------------------------
    // FECHA O ESPELHO INTELIGENTE
    // -----------------------------------------

    modalAvatar?.classList.remove("ativo");


    // -----------------------------------------
    // ABRE MINHAS MEDIDAS
    // -----------------------------------------

    modalMedidas.classList.add("ativo");

    modalMedidas.setAttribute(
        "aria-hidden",
        "false"
    );


    // -----------------------------------------
    // BUSCAR MEDIDAS SALVAS
    // -----------------------------------------

    try {

        const resposta = await fetch(
            "/MinhaConta/ObterMedidas",
            {
                method: "GET"
            }
        );


        if (!resposta.ok) {

            console.warn(
                "Não foi possível carregar as medidas."
            );

            return;
        }


        const resultado =
            await resposta.json();


        console.log(
            "MEDIDAS RECEBIDAS DO BANCO:",
            resultado
        );


        // -----------------------------------------
        // CLIENTE AINDA NÃO POSSUI MEDIDAS
        // -----------------------------------------

        if (
            !resultado.sucesso ||
            !resultado.possuiMedidas
        ) {

            return;
        }


        const medidas =
            resultado.medidas;


        // -----------------------------------------
        // MAPA DAS MEDIDAS
        // -----------------------------------------

        const mapa = {

            torax: "Torax",
            cintura: "Cintura",
            quadril: "Quadril",
            pescoco: "Pescoco",
            ombro: "Ombro",
            braco: "Braco",
            punho: "Punho",
            entrepernas: "Entrepernas"

        };


        // -----------------------------------------
        // ATUALIZAR SLIDERS E CAMPOS
        // -----------------------------------------

        Object.keys(mapa).forEach(
            function (propriedade) {

                const nome =
                    mapa[propriedade];

                const slider =
                    document.getElementById(
                        "slider" + nome
                    );

                const campo =
                    document.getElementById(
                        "input" + nome
                    );

                const valor =
                    Number(medidas[propriedade]);


                if (!slider || !campo) {
                    return;
                }


                if (!Number.isFinite(valor)) {
                    return;
                }


                // Atualiza slider
                slider.value = valor;

                // Atualiza campo
                campo.value = valor;


                // Atualiza memória do provador
                if (window.dadosProvador) {

                    window.dadosProvador[
                        propriedade
                    ] = valor;

                }

            }
        );


        console.log(
            "SLIDERS ATUALIZADOS COM AS MEDIDAS SALVAS."
        );

    }
    catch (erro) {

        console.error(
            "Erro ao carregar medidas:",
            erro
        );

    }

});

// ==========================================
// MINHAS MEDIDAS - REINICIAR
// Voltar para "Seus dados"
// ==========================================

const btnReiniciarMedidas =
    document.getElementById("btnReiniciarMedidas");

btnReiniciarMedidas?.addEventListener("click", function () {

    // Fecha o modal de medidas
    modalMedidas?.classList.remove("ativo");

    modalMedidas?.setAttribute(
        "aria-hidden",
        "true"
    );

    // Fecha o Espelho Inteligente
    modalAvatar?.classList.remove("ativo");

    // Abre novamente o cadastro inicial
    modalCadastro?.classList.add("ativo");

});

// ==========================================
// RÉGUAS PERSONALIZADAS
// ==========================================

const valoresCorpo = dadosProvador;

function atualizarRegua(nome){

    const ponteiro =
    document.getElementById(

        "ponteiro"+nome.charAt(0).toUpperCase()+nome.slice(1)

    );

    if(!ponteiro)return;

    const percentual =
    ((valoresCorpo[nome]+100)/200)*100;

    ponteiro.style.left=percentual+"%";

}

["torax","cintura","quadril"]
.forEach(atualizarRegua);

// ==========================================
// Botões + e −
// ==========================================
document
.querySelectorAll(".btn-regua")
.forEach(btn=>{

    btn.addEventListener("click",()=>{

        const alvo =
        btn.dataset.target;

        const passo =
        btn.classList.contains("mais")?5:-5;

        valoresCorpo[alvo]=

        Math.max(-100,

        Math.min(100,

        valoresCorpo[alvo]+passo));

        atualizarRegua(alvo);

        // depois ligaremos ao avatar Meshy

    });

});

// ==========================================
// Arrastar a bolinha
// ==========================================
document
.querySelectorAll(".trilho")
.forEach(trilho=>{

    const ponteiro =
    trilho.querySelector(".ponteiro");

    const nome =
    trilho.parentElement.dataset.slider;

    let arrastando=false;

    ponteiro.addEventListener("pointerdown",()=>{

        arrastando=true;

    });

    window.addEventListener("pointerup",()=>{

        arrastando=false;

    });

    window.addEventListener("pointermove",(e)=>{

        if(!arrastando)return;

        const r =
        trilho.getBoundingClientRect();

        let x =
        e.clientX-r.left;

        x=Math.max(0,Math.min(r.width,x));

        valoresCorpo[nome]=

        Math.round((x/r.width)*200-100);

        atualizarRegua(nome);

    });

});

// ==========================================
// Régua / sliders
// ==========================================
function alterarSlider(sliderId, valor){

    const slider =
    document.getElementById(sliderId);

    slider.value =
    Math.max(-100,
    Math.min(100,
    Number(slider.value)+valor));

}

document
.getElementById("maisTorax")
?.addEventListener("click",()=>alterarSlider("toraxSlider",5));

document
.getElementById("menosTorax")
?.addEventListener("click",()=>alterarSlider("toraxSlider",-5));

document
.getElementById("maisCintura")
?.addEventListener("click",()=>alterarSlider("cinturaSlider",5));

document
.getElementById("menosCintura")
?.addEventListener("click",()=>alterarSlider("cinturaSlider",-5));

document
.getElementById("maisQuadril")
?.addEventListener("click",()=>alterarSlider("quadrilSlider",5));

document
.getElementById("menosQuadril")
?.addEventListener("click",()=>alterarSlider("quadrilSlider",-5));

