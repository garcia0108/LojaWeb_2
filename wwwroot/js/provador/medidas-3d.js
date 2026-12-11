import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";


// =========================================================
// ELEMENTOS
// =========================================================

const container =
    document.getElementById("medidas3DContainer");

const canvas =
    document.getElementById("medidas3DCanvas");

const carregando =
    document.getElementById("medidas3DCarregando");

const modal =
    document.getElementById("modalMedidas");


// =========================================================
// ESTADO
// =========================================================

let cena = null;

let camera = null;

let renderer = null;

let avatar = null;

let inicializado = false;

let medidaPendente = "torax";

let fitaCurvaMeshy = null;

let fitaReta = null;

let marcadorInicio = null;

let marcadorFim = null;

let setaEntrepernas = null;

let marcadorBracoInicio = null;

let marcadorBracoFim = null;

let setaBraco = null;

let setaOmbroEsquerda = null;

let setaOmbroDireita = null;


// =========================================================
// CONTROLE DA CÂMERA
// =========================================================

const cameraAtual =
    new THREE.Vector3(
        0,
        1.0,
        4.8
    );

const cameraAlvo =
    new THREE.Vector3(
        0,
        1.0,
        4.8
    );


const focoAtual =
    new THREE.Vector3(
        0,
        1.0,
        0
    );

const focoAlvo =
    new THREE.Vector3(
        0,
        1.0,
        0
    );


// =========================================================
// ENQUADRAMENTOS
// =========================================================

const enquadramentos = {

    torax: {
        camera: {
            x: 0,
            y: 1.0,
            z: 3.20
        },
        foco: {
            x: 0,
            y: 1.05,
            z: 0
        }
    },

    cintura: {
        camera: {
            x: 0,
            y: 0.82,
            z: 3.30
        },
        foco: {
            x: 0,
            y: 0.75,
            z: 0
        }
    },

    quadril: {
        camera: {
            x: 0,
            y: 0.55,
            z: 3.35
        },
        foco: {
            x: 0,
            y: 0.45,
            z: 0
        }
    },

    pescoco: {
        camera: {
            x: 0,
            y: 2.45,
            z: 1.80
        },
        foco: {
            x: 0,
            y: 1.50,
            z: 0
        }
    },

    ombro: {
        camera: {
            x: 0,
            y: 1.15,
            z: 3.20
        },
        foco: {
            x: 0,
            y: 1.20,
            z: 0
        }
    },

    braco: {
        camera: {
            x: 0.65,
            y: 0.46,
            z: 2.65
        },
        foco: {
            x: 0.45,
            y: 1.0,
            z: 0
        }
    },

    punho: {
        camera: {
            x: 0.82,
            y: 1.05,
            z: 1.40
        },
        foco: {
            x: 0.65,
            y: 1.10,
            z: 0
        }
    },

    entrepernas: {
        camera: {
            x: 0,
            y: 1.0,
            z: 4.40
        },
        foco: {
            x: 0,
            y: 1.05,
            z: 0
        }
    }
};

// =========================================================
// CONFIGURAÇÃO DA FITA CURVA MESHY
// =========================================================

const configuracoesFitaCurva = {

    torax: {
        x: 0,
        y: 1.48,
        z: 0.55,
        escala: 0.23
    },

    cintura: {
        x: 0,
        y: 1.27,
        z: 0.55,
        escala: 0.20
    },

    quadril: {
        x: 0,
        y: 1,
        z: 0.55,
        escala: 0.22
    },

    pescoco: {
        x: 0,
        y: 2.09,
        z: 0.55,
        escala: 0.06
    },

    punho: {
        x: 0.75,
        y: 1.20,
        z: 0.55,
        escala: 0.03,
       
    }

};

// =========================================================
// INICIALIZA O AVATAR 3D
// =========================================================

function iniciar3D() {

    if (
        inicializado ||
        !container ||
        !canvas
    ) {

        return;

    }


    const largura =
        container.clientWidth;

    const altura =
        container.clientHeight;


    if (
        largura === 0 ||
        altura === 0
    ) {

        requestAnimationFrame(
            iniciar3D
        );

        return;

    }


    // =====================================================
    // CENA
    // =====================================================

    cena =
        new THREE.Scene();

    cena.background =
        new THREE.Color(
            0xf2f2f2
        );


    // =====================================================
    // LUZ
    // =====================================================

    const luzAmbiente =
        new THREE.HemisphereLight(
            0xffffff,
            0x777777,
            1.4
        );

    cena.add(
        luzAmbiente
    );


    const luzPrincipal =
        new THREE.DirectionalLight(
            0xffffff,
            1.6
        );

    luzPrincipal.position.set(
        2,
        4,
        5
    );

    cena.add(
        luzPrincipal
    );


    const luzFrontal =
        new THREE.DirectionalLight(
            0xffffff,
            0.7
        );

    luzFrontal.position.set(
        -2,
        2,
        5
    );

    cena.add(
        luzFrontal
    );


    // =====================================================
    // CÂMERA
    // =====================================================

    camera =
        new THREE.PerspectiveCamera(
            35,
            largura / altura,
            0.1,
            100
        );


    camera.position.copy(
        cameraAtual
    );


    camera.lookAt(
        focoAtual
    );


    // =====================================================
    // RENDERIZADOR
    // =====================================================

    renderer =
        new THREE.WebGLRenderer({

            canvas: canvas,

            antialias: true,

            alpha: false

        });


    renderer.setPixelRatio(
        Math.min(
            window.devicePixelRatio,
            2
        )
    );


    renderer.setSize(
        largura,
        altura,
        false
    );


    // =====================================================
    // CARREGAR AVATAR
    // =====================================================

    const loader =
        new GLTFLoader();


    if (carregando) {

        carregando.style.display =
            "flex";

    }


    loader.load(

        "/assets/avatar/adult-male-lod.glb",


        function (gltf) {

            avatar =
                gltf.scene;


            // =================================================
            // TAMANHO
            // =================================================

            avatar.scale.set(
                1.4,
                1.4,
                1.4
            );


            // =================================================
            // POSIÇÃO
            // =================================================

            avatar.position.set(
                0,
                -0.25,
                0
            );


            // =================================================
            // ROTAÇÃO
            // =================================================

           // avatar.rotation.y =
               // 0.30;

            // =========================================================
            // FITA 3D MESHY - TÓRAX
            // =========================================================

            loader.load(
                "/assets/avatar/fita-medidas.glb",

                function (gltfFita) {

                    fitaCurvaMeshy = gltfFita.scene;

                    // -------------------------------------------------
                    // MATERIAL
                    // -------------------------------------------------

                    fitaCurvaMeshy.traverse(function (obj) {

                        if (obj.isMesh) {

                            obj.material = obj.material.clone();

                            obj.material.color.set(0x222222);

                            obj.material.roughness = 0.75;

                            obj.material.metalness = 0;

                        }

                    });

                    // -------------------------------------------------
                    // TAMANHO INICIAL - TÓRAX
                    // -------------------------------------------------

                    fitaCurvaMeshy.scale.set(
                        0.23,
                        0.23,
                        0.23
                    );

                    // -------------------------------------------------
                    // POSIÇÃO - TÓRAX
                    // -------------------------------------------------

                    fitaCurvaMeshy.position.set(
                        0,
                        1.48,
                        0.55
                    );


                    // -------------------------------------------------
                    // ROTAÇÃO
                    // -------------------------------------------------

                    fitaCurvaMeshy.rotation.x = 0;

                    // -------------------------------------------------
                    // VISIBILIDADE
                    // -------------------------------------------------

                    fitaCurvaMeshy.visible = true;

                    // -------------------------------------------------
                    // RENDERIZA NA FRENTE
                    // -------------------------------------------------

                    fitaCurvaMeshy.traverse(function (obj) {

                        if (obj.isMesh) {

                            obj.renderOrder = 30;

                        }

                    });

                    cena.add(
                        fitaCurvaMeshy
                    );

                    console.log(
                        "Fita 3D Meshy carregada:",
                        fitaCurvaMeshy
                    );

                },

                undefined,

                function (erro) {

                    console.error(
                        "Erro ao carregar fita 3D Meshy:",
                        erro
                    );

                }
            );


            // =================================================
            // ADICIONA À CENA
            // =================================================

            cena.add(
                avatar
            );

            // ==========================================
            // FITA RETA 3D - BRAÇO
            // ==========================================

            const geometriaFitaReta =
                new THREE.BoxGeometry(0.035, 0.75, 0.035);

            const materialFitaReta =
                new THREE.MeshStandardMaterial({
                    color: 0x222222,
                    roughness: 0.8,
                    metalness: 0
                });

            fitaReta =
                new THREE.Mesh(
                    geometriaFitaReta,
                    materialFitaReta
                );

            // Posição inicial do braço
            fitaReta.position.set(
                0.48,
                1.60,
                0.45
            );

            fitaReta.rotation.set(
                0,
                0,
                0.75
            );;

            fitaReta.visible = false;
            fitaReta.renderOrder = 30;

            cena.add(fitaReta);

            // ==========================================
            // MARCADORES - ENTREPERNA
            // ==========================================

            const geometriaMarcador =
                new THREE.SphereGeometry(
                    0.045,
                    16,
                    16
                );

            const materialMarcador =
                new THREE.MeshStandardMaterial({
                    color: 0x222222,
                    roughness: 0.8,
                    metalness: 0
                });

            marcadorInicio =
                new THREE.Mesh(
                    geometriaMarcador,
                    materialMarcador
                );

            marcadorFim =
                new THREE.Mesh(
                    geometriaMarcador,
                    materialMarcador
                );


            // Ponto inicial — região da virilha
            marcadorInicio.position.set(
                0,
                0.82,
                0.45
            );


            // Ponto final — região próxima ao joelho
            marcadorFim.position.set(
                0,
                0.02,
                0.45
            );


            // Começam escondidos
            marcadorInicio.visible = false;
            marcadorFim.visible = false;


            // Renderizam na frente do avatar
            marcadorInicio.renderOrder = 31;
            //marcadorFim.renderOrder = 31;


            cena.add(marcadorInicio);
            //cena.add(marcadorFim);

            // ==========================================
            // SETA - ENTREPERNAS
            // ==========================================

            const origemSeta =
                new THREE.Vector3(
                    0,
                    0.82,
                    0.45
                );

            const direcaoSeta =
                new THREE.Vector3(
                    0,
                    -1,
                    0
                );

            const comprimentoSeta = 0.80;

            setaEntrepernas =
                new THREE.ArrowHelper(
                    direcaoSeta,
                    origemSeta,
                    comprimentoSeta,
                    0x222222,
                    0.12,
                    0.15
                );

            setaEntrepernas.visible = false;

            cena.add(
                setaEntrepernas
            );

            // ==========================================
            // MARCADORES - BRAÇO
            // ==========================================

            marcadorBracoInicio =
                new THREE.Mesh(
                    geometriaMarcador,
                    materialMarcador
                );

            marcadorBracoFim =
                new THREE.Mesh(
                    geometriaMarcador,
                    materialMarcador
                );


            // Ponto inicial — região do ombro
            marcadorBracoInicio.position.set(
                0.38,
                1.57,
                0.45
            );


            // Ponto final — região próxima ao punho
            marcadorBracoFim.position.set(
                0.73,
                1.21,
                0.45
            );


            marcadorBracoInicio.visible = false;
            //marcadorBracoFim.visible = false;

            marcadorBracoInicio.renderOrder = 31;
            //marcadorBracoFim.renderOrder = 31;

            cena.add(marcadorBracoInicio);
            //cena.add(marcadorBracoFim);

            // ==========================================
            // SETA - BRAÇO
            // ==========================================

            const direcaoSetaBraco =
                new THREE.Vector3(
                    0.68,
                    -0.73,
                    0
                ).normalize();

            setaBraco =
                new THREE.ArrowHelper(
                    direcaoSetaBraco,
                    new THREE.Vector3(
                        0.48,
                        1.47,
                        0.45
                    ),
                    0.42,
                    0x222222,
                    0.10,
                    0.10
                );

            setaBraco.visible = false;

            cena.add(setaBraco);

            // ==========================================
            // SETAS - OMBRO
            // ==========================================

            const direcaoOmbroEsquerda =
                new THREE.Vector3(
                    -1,
                    0,
                    0
                );

            const direcaoOmbroDireita =
                new THREE.Vector3(
                    1,
                    0,
                    0
                );


            // Seta esquerda
            setaOmbroEsquerda =
                new THREE.ArrowHelper(
                    direcaoOmbroEsquerda,
                    new THREE.Vector3(
                        -0.02,
                        1.75,
                        0.45
                    ),
                    0.18,
                    0x222222,
                    0.08,
                    0.080
                );


            // Seta direita
            setaOmbroDireita =
                new THREE.ArrowHelper(
                    direcaoOmbroDireita,
                    new THREE.Vector3(
                        0.02,
                        1.75,
                        0.45
                    ),
                    0.18,
                    0x222222,
                    0.08,
                    0.080
                );


            setaOmbroEsquerda.visible = false;
            setaOmbroDireita.visible = false;


            cena.add(setaOmbroEsquerda);
            cena.add(setaOmbroDireita);

            if (carregando) {

                carregando.style.display =
                    "none";

            }


            inicializado =
                true;


            aplicarEnquadramento(
                medidaPendente
            );


            animar();


            console.log(
                "Avatar 3D das medidas carregado."
            );

        },


        function () {

            // progresso

        },


        function (erro) {

            console.error(
                "Erro ao carregar avatar das medidas:",
                erro
            );


            if (carregando) {

                carregando.style.display =
                    "none";

            }

        }

    );

}


// =========================================================
// MUDA O ENQUADRAMENTO
// =========================================================

function aplicarEnquadramento(
    nomeMedida
) {

    const config =
        enquadramentos[
        nomeMedida
        ] ||
        enquadramentos.torax;


    cameraAlvo.set(

        config.camera.x,

        config.camera.y,

        config.camera.z

    );


    focoAlvo.set(

        config.foco.x,

        config.foco.y,

        config.foco.z

    );

}


// =========================================================
// FUNÇÃO PÚBLICA
// =========================================================

window.moverAvatarMedida =
    function (nomeMedida) {

        medidaPendente =
            nomeMedida;


        // =====================================================
        // FITA CURVA
        // =====================================================

        if (fitaCurvaMeshy) {

            const config =
                configuracoesFitaCurva[nomeMedida];

            if (config) {

                fitaCurvaMeshy.visible = true;

                fitaCurvaMeshy.position.set(
                    config.x,
                    config.y,
                    config.z
                );

                fitaCurvaMeshy.scale.set(
                    config.escala,
                    config.escala,
                    config.escala
                );

                if (nomeMedida === "punho") {

                    fitaCurvaMeshy.rotation.z = 0.60;

                } else {

                    fitaCurvaMeshy.rotation.z = 0;

                }

            } else {

                fitaCurvaMeshy.visible = false;

            }

        }


        // =====================================================
        // FITA RETA
        // =====================================================

        if (fitaReta) {

            fitaReta.visible =
                nomeMedida === "braco" ||
                nomeMedida === "entrepernas" ||
                nomeMedida === "ombro";

            marcadorInicio.visible =
                nomeMedida === "entrepernas";

            marcadorFim.visible =
                nomeMedida === "entrepernas";

            setaEntrepernas.visible =
                nomeMedida === "entrepernas";

            marcadorBracoInicio.visible =
                nomeMedida === "braco";

            marcadorBracoFim.visible =
                nomeMedida === "braco";

            setaOmbroEsquerda.visible =
                nomeMedida === "ombro";

            setaOmbroDireita.visible =
                nomeMedida === "ombro";

            setaBraco.visible =
                nomeMedida === "braco";

            // ==========================================
            // ENTREPERNAS
            // ==========================================
            if (nomeMedida === "entrepernas") {

                fitaReta.scale.set(
                    1,
                    0.90,
                    0.50
                );

                fitaReta.position.set(
                    0,
                    0.47,
                    0.45
                );

                fitaReta.rotation.set(
                    0,
                    0,
                    0
                );

            }

            // ==========================================
            // BRAÇO
            // ==========================================
            if (nomeMedida === "braco") {

                fitaReta.scale.set(
                    1,
                    0.64,
                    1
                );

                fitaReta.position.set(
                    0.57,
                    1.37,
                    0.45
                );

                fitaReta.rotation.set(
                    0,
                    0,
                    0.77
                );

            }

            // ==========================================
            // OMBRO
            // ==========================================
            if (nomeMedida === "ombro") {

                fitaReta.scale.set(
                    1,
                    0.40,
                    1
                );

                fitaReta.position.set(
                    0,
                    1.75,
                    0.45
                );
   
                fitaReta.rotation.set(
                    0,
                    0,
                    Math.PI / 2
                );

            }

        }


        // =====================================================
        // GARANTE A INICIALIZAÇÃO
        // =====================================================

        if (!inicializado) {

            iniciar3D();

            return;

        }


        // =====================================================
        // MUDA O ENQUADRAMENTO
        // =====================================================

        aplicarEnquadramento(
            nomeMedida
        );

    };

// =========================================================
// ANIMAÇÃO
// =========================================================

function animar() {

    if (
        !inicializado ||
        !camera ||
        !renderer ||
        !cena
    ) {

        return;

    }


    requestAnimationFrame(
        animar
    );


    // =====================================================
    // MOVIMENTO SUAVE DA CÂMERA
    // =====================================================

    cameraAtual.lerp(
        cameraAlvo,
        0.08
    );


    focoAtual.lerp(
        focoAlvo,
        0.08
    );


    camera.position.copy(
        cameraAtual
    );


    camera.lookAt(
        focoAtual
    );


    renderer.render(
        cena,
        camera
    );

}


// =========================================================
// DETECTA ABERTURA DO MODAL
// =========================================================

if (modal) {

    const observer =
        new MutationObserver(
            function () {

                if (
                    modal.classList.contains(
                        "ativo"
                    )
                ) {

                    iniciar3D();

                }

            }
        );


    observer.observe(
        modal,
        {
            attributes: true,
            attributeFilter: [
                "class"
            ]
        }
    );

}


// =========================================================
// TÓRAX / CINTURA / OUTRAS MEDIDAS
// =========================================================

if (modal) {

    let ultimaMedida =
        null;


    modal.addEventListener(
        "pointerover",
        function (event) {

            const elemento =
                event.target.closest(
                    "[data-medida]"
                );


            if (!elemento) {
                return;
            }


            if (
                !modal.contains(
                    elemento
                )
            ) {
                return;
            }


            const nome =
                elemento.dataset.medida;


            if (
                !nome ||
                nome === ultimaMedida
            ) {

                return;

            }


            ultimaMedida =
                nome;


            window.moverAvatarMedida(
                nome
            );

        }
    );


    // =====================================================
    // TOUCH / CLIQUE
    // =====================================================

    modal.addEventListener(
        "click",
        function (event) {

            const elemento =
                event.target.closest(
                    "[data-medida]"
                );


            if (!elemento) {
                return;
            }


            const nome =
                elemento.dataset.medida;


            if (!nome) {
                return;
            }


            ultimaMedida =
                nome;


            window.moverAvatarMedida(
                nome
            );

        }
    );

}


// =========================================================
// REDIMENSIONAMENTO
// =========================================================

window.addEventListener(
    "resize",
    function () {

        if (
            !renderer ||
            !camera ||
            !container
        ) {

            return;

        }


        const largura =
            container.clientWidth;

        const altura =
            container.clientHeight;


        if (
            largura === 0 ||
            altura === 0
        ) {

            return;

        }


        renderer.setSize(
            largura,
            altura,
            false
        );


        camera.aspect =
            largura / altura;


        camera.updateProjectionMatrix();

    }
);