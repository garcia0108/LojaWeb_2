import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

let renderer;
let scene;
let camera;
let avatar;
let grupoProvador;

/**
 * Inicializa o avatar 3D estático.
 */
export function inicializarAvatar() {

    const container = document.getElementById("avatar3DContainer");

    if (!container) {
        console.warn("Container do avatar 3D não encontrado.");
        return;
    }

    // Evita criar dois renderizadores.
    if (renderer) {
        return;
    }

    // =====================================================
    // CENA
    // =====================================================

    scene = new THREE.Scene();

    grupoProvador = new THREE.Group();
    scene.add(grupoProvador);

    // =====================================================
    // CÂMERA
    // =====================================================

    camera = new THREE.PerspectiveCamera(
        35,
        container.clientWidth / container.clientHeight,
        0.1,
        100
    );

    camera.position.set(0, 1.0, 4.5);

    // =====================================================
    // RENDERIZADOR
    // =====================================================

    renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true
    });

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );

    renderer.setSize(
        container.clientWidth,
        container.clientHeight
    );

    container.appendChild(renderer.domElement);

    // =====================================================
    // ILUMINAÇÃO
    // =====================================================

    const luzAmbiente = new THREE.AmbientLight(
        0xffffff,
        1.4
    );

    scene.add(luzAmbiente);

    const luzPrincipal = new THREE.DirectionalLight(
        0xffffff,
        2
    );

    luzPrincipal.position.set(
        2,
        4,
        3
    );

    scene.add(luzPrincipal);

    // =====================================================
    // CARREGAR AVATAR
    // =====================================================

    const loader = new GLTFLoader();

    loader.load(
        "/assets/avatar/adult-male-lod.glb",

        function (gltf) {

            avatar = gltf.scene;

            // =================================================
            // CONFIGURAÇÃO VISUAL
            // =================================================

            avatar.scale.set(
                1.4,
                1.4,
                1.4
            );

            avatar.position.set(
                0,
                -0.25,
                0
            );

            avatar.rotation.y = 0.30;

            grupoProvador.add(avatar);

            // NOVA POLO 3D
            const loaderRoupa = new GLTFLoader();

            loaderRoupa.load(
                "/assets/avatar/gray-polo-shirt.glb",
                function (gltfRoupa) {

                    const camisa = gltfRoupa.scene;
                    camisa.traverse((obj) => {
                        if (obj.isMesh) {
                            console.log(
                                "MESH DA POLO:",
                                obj.name,
                                "MATERIAL:",
                                obj.material?.name
                            );
                        }
                    });

                    function obterCorPolo(nomeCor) {

                        if (!nomeCor) {
                            return "#556B2F";
                        }

                        const cor = nomeCor
                            .toLowerCase()
                            .normalize("NFD")
                            .replace(/[\u0300-\u036f]/g, "");

                       const mapaCores = {
                            "verde musgo": "#556B2F",
                            "verde": "#228B22",
                            "azul royal": "#4169E1",
                            "azul": "#2563EB",
                            "preto": "#111111",
                            "branco": "#F5F5F5",
                            "cinza": "#777777",
                            "cinza claro": "#BDBDBD",
                            "vermelho": "#B91C1C",
                            "amarelo": "#EAB308",
                            "laranja": "#EA580C",
                            "rosa": "#EC4899",
                            "roxo": "#7C3AED",
                            "marrom": "#78350F",
                            "bege": "#D6C2A3"
                        };

                        return mapaCores[cor] || "#556B2F";
                    }


                    function aplicarCorPolo(nomeCor) {

                        if (!camisa) {
                            return;
                        }

                        //obter Cor hexadecimal da polo
                        const hexadecimal =
                            window.obterCorVisual
                                ? window.obterCorVisual(nomeCor)
                                : "#556B2F";

                        camisa.traverse((obj) => {

                            if (!obj.isMesh || !obj.material) {
                                return;
                            }

                            if (Array.isArray(obj.material)) {

                                obj.material.forEach(material => {

                                    if (material && material.color) {
                                        material.color.set(hexadecimal);
                                    }

                                });

                            } else {

                                obj.material.color.set(hexadecimal);

                            }

                        });

                        console.log(
                            "Cor da polo atualizada:",
                            nomeCor,
                            hexadecimal
                        );
                    }

                    window.aplicarCorPolo = aplicarCorPolo;

                    camisa.scale.set(10, 8, 13);//(10=LARGURA, 8=ALTURA, 12=PROFUNDIDADE)
                    camisa.position.set(0, 0.99, 0);
                    camisa.rotation.y = 0.30;

                    grupoProvador.add(camisa);

                    window.camisaProvador = camisa;

                    const corAtual =
                        document.getElementById("nomeCorSelecionada")?.textContent?.trim();

                    console.log("COR DO PRODUTO ENVIADA PARA A POLO:", corAtual);

                    if (window.obterCorVisual && corAtual) {
                        aplicarCorPolo(corAtual);
                    } else {
                        console.warn("obterCorVisual não encontrada ou cor vazia:", corAtual);
                    }

                    console.log("Polo 3D carregada!");

                },
                function (progresso) {

                    if (!progresso.total) return;

                    const percentual =
                        (progresso.loaded / progresso.total) * 100;

                    console.log(
                        `Carregando polo: ${percentual.toFixed(0)}%`
                    );

                },
                function (erro) {

                    console.error(
                        "Erro ao carregar a polo 3D:",
                        erro
                    );

                }
            );

            console.log("Avatar estático carregado.");

            // Remove mensagem de carregamento.
            const carregando =
                document.getElementById("avatar3DCarregando");

            if (carregando) {
                carregando.style.display = "none";
            }

            // Disponibiliza o avatar para futuras funcionalidades.
            window.avatarMesh = avatar;
        },

        function (progresso) {

            if (!progresso.total) {
                return;
            }

            const percentual =
                (progresso.loaded / progresso.total) * 100;

            console.log(
                `Carregando avatar: ${percentual.toFixed(0)}%`
            );
        },

        function (erro) {

            console.error(
                "Erro ao carregar o avatar 3D:",
                erro
            );

            const carregando =
                document.getElementById("avatar3DCarregando");

            if (carregando) {
                carregando.textContent =
                    "Não foi possível carregar o avatar.";
            }
        }
    );

    // =====================================================
    // RESPONSIVIDADE
    // =====================================================

    window.addEventListener("resize", () => {

        if (!camera || !renderer) {
            return;
        }

        const largura = container.clientWidth;
        const altura = container.clientHeight;

        if (largura === 0 || altura === 0) {
            return;
        }

        camera.aspect = largura / altura;

        camera.updateProjectionMatrix();

        renderer.setSize(
            largura,
            altura
        );
    });

    // =====================================================
    // LOOP DE RENDERIZAÇÃO
    // =====================================================

    function animar() {

        requestAnimationFrame(animar);

        renderer.render(
            scene,
            camera
        );
    }

    animar();
}

// =========================================================
// CONTROLES DE VISUALIZAÇÃO DO ESPELHO
// =========================================================

document.querySelectorAll(".btn-visao").forEach(botao => {

    botao.addEventListener("click", function () {

        const visao = this.dataset.visao;

        // Atualiza botão ativo
        document
            .querySelectorAll(".btn-visao")
            .forEach(btn => btn.classList.remove("ativo"));

        this.classList.add("ativo");

        // Aguarda os modelos carregarem
        if (!grupoProvador) {
            return;
        }

        if (visao === "frente") {

            grupoProvador.rotation.y = 0;

        }

        if (visao === "lateral") {

            grupoProvador.rotation.y = Math.PI / 2;

        }

        if (visao === "costas") {

            grupoProvador.rotation.y = Math.PI;

        }

    });

});

// Disponibiliza a função para o provador.
window.inicializarAvatar = inicializarAvatar;