$(document).ready(function() {

    // ========================================
    // 1. CONTROLE DO MENU DROPDOWN (DESKTOP)
    // ========================================
    $('.nav-item.dropdown > a').on('click', function(event) {
        // Impede que o link '#' recarregue a página
        event.preventDefault();
        event.stopPropagation(); // Impede que o clique se propague para o 'document'

        let parentLi = $(this).parent();

        // Fecha outros dropdowns que possam estar abertos
        $('.nav-item.dropdown').not(parentLi).removeClass('active');
        $('.nav-item.dropdown').not(parentLi).find('> a').attr('aria-expanded', 'false');

        // Alterna a classe 'active' no dropdown clicado
        parentLi.toggleClass('active');

        // Atualiza o atributo ARIA para acessibilidade
        let isExpanded = parentLi.hasClass('active');
        $(this).attr('aria-expanded', isExpanded);
    });

    // ========================================
    // 2. CONTROLE DO MENU MOBILE
    // ========================================
    const mobileBtn = $('#mobile_btn');
    const mobileMenu = $('#mobile_menu');
    mobileBtn.on('click', function() {
        mobileMenu.toggleClass('active'); // Usa a classe 'active' para exibir/ocultar
        mobileBtn.find('i').toggleClass('fa-bars fa-times'); // Alterna o ícone

        // Atualiza o atributo ARIA para acessibilidade
        let isExpanded = mobileMenu.hasClass('active');
        $(this).attr('aria-expanded', isExpanded);
    });

    // ========================================
    // 3. LÓGICA PARA ATIVAR O ITEM DO MENU DA PÁGINA ATUAL
    // ========================================
    function setActiveMenuItem() {
        let currentPage = window.location.pathname.split('/').pop() || 'index.html';
        if (currentPage === '') currentPage = 'index.html'; // Garante que a raiz do site aponte para o index

        $('#nav_list a, #mobile_nav_list a').each(function() {
            let linkHref = $(this).attr('href');
            if (linkHref.toLowerCase() === currentPage.toLowerCase()) {
                $(this).closest('.nav-item').addClass('active');
                // Para dropdowns, ativa o item pai também
                $(this).closest('.dropdown-menu').parent('.dropdown').addClass('active');
            }
        });
    }
    setActiveMenuItem();

    // ========================================
    // 4. PALAVRA DO DIA
    // ========================================
    function mostrarPalavraDoDia() {
        if ($('#texto-palavra').length) {
            const palavras = [
                "O Senhor é o meu pastor; de nada terei falta. <br><strong>Salmos 23:1</strong>",
                "Tudo posso naquele que me fortalece. <br><strong>Filipenses 4:13</strong>",
                "Deus é o nosso refúgio e a nossa fortaleza, auxílio sempre presente na adversidade. <br><strong>Salmos 46:1</strong>",
                "O amor é paciente, o amor é bondoso. Não inveja, não se vangloria, não se orgulha. <br><strong>1 Coríntios 13:4</strong>",
                "Porque sou eu que conheço os planos que tenho para vocês, diz o Senhor, planos de fazê-los prosperar e não de lhes causar dano, planos de dar-lhes esperança e um futuro. <br><strong>Jeremias 29:11</strong>",
                "Lancem sobre ele toda a sua ansiedade, porque ele tem cuidado de vocês. <br><strong>1 Pedro 5:7</strong>",
                "O Senhor te abençoe e te guarde; o Senhor faça resplandecer o seu rosto sobre ti e te conceda graça. <br><strong>Números 6:24-25</strong>",
                "Pois o salário do pecado é a morte, mas o dom gratuito de Deus é a vida eterna em Cristo Jesus, nosso Senhor. <br><strong>Romanos 6:23</strong>",
                "Combati o bom combate, terminei a corrida, guardei a fé. <br><strong>2 Timóteo 4:7</strong>",
                "Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna. <br><strong>João 3:16</strong>",
                "O coração alegre aformoseia o rosto. <br><strong>Provérbios 15:13</strong>",
                "Mil poderão cair ao seu lado; dez mil, à sua direita, mas nada o atingirá. <br><strong>Salmos 91:7</strong>",
                "Disse-lhe Jesus: 'Eu sou o caminho, a verdade e a vida. Ninguém vem ao Pai, a não ser por mim'. <br><strong>João 14:6</strong>",
                "O Senhor é a minha luz e a minha salvação; de quem terei temor? <br><strong>Salmos 27:1</strong>",
                "Confie no Senhor de todo o seu coração e não se apoie em seu próprio entendimento. <br><strong>Provérbios 3:5</strong>",
                "Sejam fortes e corajosos. Não tenham medo nem fiquem apavorados por causa deles, pois o Senhor, o seu Deus, vai com vocês; nunca os deixará, nunca os abandonará. <br><strong>Deuteronômio 31:6</strong>",
                "Venham a mim, todos os que estão cansados e sobrecarregados, e eu lhes darei descanso. <br><strong>Mateus 11:28</strong>",
                "Pois a palavra de Deus é viva e eficaz, e mais afiada que qualquer espada de dois gumes. <br><strong>Hebreus 4:12</strong>",
                "Mas aqueles que esperam no Senhor renovam as suas forças. Voam alto como águias. <br><strong>Isaías 40:31</strong>",
                "Não se amoldem ao padrão deste mundo, mas transformem-se pela renovação da sua mente. <br><strong>Romanos 12:2</strong>",
                "O ladrão vem apenas para roubar, matar e destruir; eu vim para que tenham vida, e a tenham plenamente. <br><strong>João 10:10</strong>",
                "O temor do Senhor é o princípio da sabedoria. <br><strong>Provérbios 9:10</strong>",
                "Portanto, se alguém está em Cristo, é nova criação. As coisas antigas já passaram; eis que surgiram coisas novas! <br><strong>2 Coríntios 5:17</strong>",
                "Deleitem-se no Senhor, e ele atenderá aos desejos do seu coração. <br><strong>Salmos 37:4</strong>",
                "E sabemos que todas as coisas contribuem juntamente para o bem daqueles que amam a Deus. <br><strong>Romanos 8:28</strong>",
                "Se confessarmos os nossos pecados, ele é fiel e justo para perdoar os nossos pecados e nos purificar de toda injustiça. <br><strong>1 João 1:9</strong>",
                "Aquele que habita no abrigo do Altíssimo e descansa à sombra do Todo-poderoso pode dizer ao Senhor: 'Tu és o meu refúgio e a minha fortaleza, o meu Deus, em quem confio'. <br><strong>Salmos 91:1-2</strong>",
                "Pois onde se reunirem dois ou três em meu nome, ali eu estou no meio deles. <br><strong>Mateus 18:20</strong>",
                "Este é o dia que o Senhor fez; regozijemo-nos e alegremo-nos nele. <br><strong>Salmos 118:24</strong>",
                "Instrua a criança no caminho em que deve andar, e até quando envelhecer não se desviará dele. <br><strong>Provérbios 22:6</strong>",
                "Busquem, pois, em primeiro lugar o Reino de Deus e a sua justiça, e todas essas coisas lhes serão acrescentadas. <br><strong>Mateus 6:33</strong>"
            ];
            const hoje = new Date();
            const diaDoMes = hoje.getDate();
            const index = (diaDoMes - 1) % palavras.length;
            $('#texto-palavra').html(palavras[index]);
        }
    }
    mostrarPalavraDoDia();

    // ========================================
    // 5. CARROSSEL DE FOTOS
    // ========================================
    if ($('#carrossel').length > 0) {
        let currentSlide = 0;
        const slides = $('.slide');
        const totalSlides = slides.length;

        function showSlide(n) {
            slides.removeClass('active').eq(n).addClass('active');
        }

        function nextSlide() {
            currentSlide = (currentSlide + 1) % totalSlides;
            showSlide(currentSlide);
        }

        $('#next').on('click', nextSlide);

        $('#prev').on('click', function() {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            showSlide(currentSlide);
        });

        // Troca automática de slides a cada 5 segundos
        setInterval(nextSlide, 5000);
        showSlide(currentSlide); // Mostra o primeiro slide ao carregar
    }
    
    // ========================================
    // 6. FUNCIONALIDADE DE COPIAR CHAVE PIX
    // ========================================
    $('#copy-pix-btn').on('click', function() {
        const pixKey = $('#pix-key').text();
        navigator.clipboard.writeText(pixKey).then(() => {
            $(this).html('<i class="fa-solid fa-check"></i> Copiado!');
            setTimeout(() => {
                $(this).html('<i class="fa-solid fa-copy"></i> Copiar');
            }, 2000);
        }).catch(err => {
            alert('Erro ao copiar a chave: ' + err);
        });
    });

    // ========================================
    // 7. FECHAR DROPDOWN AO CLICAR FORA
    // ========================================
    $(document).on('click', function(event) {
        if (!$(event.target).closest('.nav-item.dropdown').length) {
            $('.nav-item.dropdown').removeClass('active');
            $('.nav-item.dropdown > a').attr('aria-expanded', 'false');
        }
    });

});