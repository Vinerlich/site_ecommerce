// Aguarda todo o documento HTML ser completamente carregado e interpretado pelo navegador
document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. LÓGICA DO MENU HAMBÚRGUER (Global)
    // ==========================================
    // Captura o botão hambúrguer e a lista de links do menu por ID
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    // Verifica se os elementos do menu existem na página atual
    if (menuToggle && navMenu) {
        // Adiciona um evento de escuta para capturar o clique no botão hambúrguer
        menuToggle.addEventListener("click", () => {
            // Alterna a classe 'open' no menu. Se tiver ela mostra, se não tiver esconde (CSS faz isso)
            navMenu.classList.toggle("open");
            
            // Captura a tag de ícone que está dentro do botão para mudar o desenho
            const icon = menuToggle.querySelector("i");
            // Alterna os desenhos do ícone entre as "barras" e o "X" de fechar
            icon.classList.toggle("fa-bars");
            icon.classList.toggle("fa-times");
        });
    }

    // ==========================================
    // 2. LÓGICA DO SLIDER ROTATIVO (index.html)
    // ==========================================
    // Captura o elemento de imagem do slider principal por ID
    const techSlider = document.getElementById("techSlider");
    
    // Condicional para garantir que o script só rode se a imagem do slider estiver na tela atual
    if (techSlider) {
        // Lista contendo o caminho das 4 imagens de tecnologia (Requisito)
        const images = [
            "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80"
        ];
        // Variável contadora para rastrear qual imagem está sendo exibida no momento
        let currentIndex = 0;
        // Estado booleano para controlar se o slider automático está ativo ou pausado
        let isPlaying = true;
        // Variável reservada para armazenar o ID de controle do loop automático (setInterval)
        let intervalId;

        // Função responsável por realizar a troca das imagens aplicando o efeito visual
        function changeImage() {
            // Remove o estado visível e adiciona a classe fade-out (opacidade 0)
            techSlider.classList.remove("fade-in");
            techSlider.classList.add("fade-out");
            
            // Aguarda 150 milissegundos (tempo em que a imagem sumiu) para trocar o link da imagem
            setTimeout(() => {
                // Avança o contador de índice de forma circular (de 0 a 3, depois volta a 0)
                currentIndex = (currentIndex + 1) % images.length;
                // Altera o atributo src da imagem para o novo link da lista
                techSlider.src = images[currentIndex];
                // Remove o fade-out e reaplica a classe fade-in trazendo a nova imagem suavemente
                techSlider.classList.remove("fade-out");
                techSlider.classList.add("fade-in");
            }, 150);
        }

        // Função responsável por dar início ao ciclo automático do carrossel
        function startInterval() {
            // Executa a função changeImage a cada 3000 milissegundos (3 segundos) e guarda o ID
            intervalId = setInterval(changeImage, 3000);
        }

        // Captura os botões de controle do carrossel pelos IDs correspondentes
        const btnNext = document.getElementById("btnNext");
        const btnPause = document.getElementById("btnPause");

        // Se o botão Avançar existir, adiciona o evento para disparar a troca de imagem imediatamente ao clicar
        if (btnNext) btnNext.addEventListener("click", changeImage);

        // Se o botão Pausa existir, adiciona a lógica para interromper ou retomar o temporizador
        if (btnPause) {
            btnPause.addEventListener("click", () => {
                // Se o slider estiver rodando (isPlaying for true)
                if (isPlaying) {
                    // Interrompe e limpa definitivamente o setInterval ativo (Requisito)
                    clearInterval(intervalId);
                    // Atualiza o texto do botão para "Retomar" indicando a nova ação
                    btnPause.textContent = "Retomar";
                    // Troca as classes CSS para mudar a cor do botão de vermelho para verde
                    btnPause.classList.remove("btn-pause");
                    btnPause.classList.add("btn-resume");
                } else {
                    // Caso estivesse pausado, recomeça o ciclo automático chamando a função
                    startInterval();
                    // Restaura o texto do botão para "Pausa"
                    btnPause.textContent = "Pausa";
                    // Devolve as cores originais vermelhas do estilo de pausa
                    btnPause.classList.remove("btn-resume");
                    btnPause.classList.add("btn-pause");
                }
                // Inverte o estado booleano da variável de controle de reprodução
                isPlaying = !isPlaying;
            });
        }
        
        // Ativa o carrossel automático assim que a página termina de abrir
        startInterval();
    }

    // ==========================================
    // 3. LÓGICA DO SLIDER SECUNDÁRIO (historia.html)
    // ==========================================
    // Captura a tag de imagem do segundo carrossel da página institucional
    const infraSlider = document.getElementById("infraSlider");
    if (infraSlider) {
        // Lista contendo os caminhos das 4 imagens de alta resolução sobre infraestrutura
        const infraImages = [
            "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=800&q=80"
        ];
        // Rastreia a posição atual da imagem do carrossel secundário
        let infraIndex = 0;

        // Escuta o clique na seta direita de avançar
        document.getElementById("infraNext").addEventListener("click", () => {
            // Avança o índice de forma circular baseado no tamanho do array
            infraIndex = (infraIndex + 1) % infraImages.length;
            // Substitui o link da imagem atual
            infraSlider.src = infraImages[infraIndex];
        });

        // Escuta o clique na seta esquerda de retroceder
        document.getElementById("infraPrev").addEventListener("click", () => {
            // Diminui o índice somando o comprimento para evitar que caia em números negativos
            infraIndex = (infraIndex - 1 + infraImages.length) % infraImages.length;
            // Substitui o link da imagem atual pelo anterior
            infraSlider.src = infraImages[infraIndex];
        });
    }

    // ==========================================
    // 4. EVENT HANDLING E FOCO SEQUENCIAL (cadastro.html)
    // ==========================================
    // Captura o elemento do formulário de cadastro por ID
    const form = document.getElementById("cadastroForm");
    if (form) {
        // Localiza todos os elementos que possuem a classe '.input-field' dentro do formulário e cria uma Array real
        const inputs = Array.from(form.querySelectorAll(".input-field"));

        // Varre a lista de inputs identificando cada elemento e seu índice de posição (0, 1, 2)
        inputs.forEach((input, index) => {
            // Adiciona um evento que monitora quando qualquer tecla é pressionada dentro do campo
            input.addEventListener("keydown", (event) => {
                // Filtra as ações e executa o bloco apenas se a tecla pressionada for 'Enter' (Requisito)
                if (event.key === "Enter") {
                    // Cancela o comportamento nativo do Enter que enviaria e recarregaria o formulário
                    event.preventDefault(); 
                    
                    // Condicional que verifica se o input atual NÃO é o último campo da lista
                    if (index < inputs.length - 1) {
                        // Move o foco do cursor programaticamente para o próximo elemento input da fila (Requisito)
                        inputs[index + 1].focus();
                    } else {
                        // Caso seja o último input, retira o cursor de foco limpando a seleção da tela
                        inputs[index].blur();
                    }
                }
            });
        });

        // Adiciona um evento de escuta para quando o formulário for enviado (Submit)
        form.addEventListener("submit", (e) => {
            // Previne o recarregamento padrão da página ao dar submit
            e.preventDefault();
            // Dispara um alerta de confirmação em tela simulando o sucesso do envio
            alert("Cadastro enviado com sucesso para o AvançaTech!");
        });
    }
});