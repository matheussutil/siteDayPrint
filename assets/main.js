// --- JAVASCRIPT ---

        // 1. Lógica para o Menu Mobile (hambúrguer)
        const mobileMenu = document.getElementById('mobile-menu');
        const navLinks = document.querySelector('.nav-links');

        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // 2. Lógica para enviar o formulário para o WhatsApp
        const formOrcamento = document.getElementById('form-orcamento');

        formOrcamento.addEventListener('submit', function (event) {
            // Impede o comportamento padrão do formulário (que seria recarregar a página)
            event.preventDefault();

            // **IMPORTANTE:** Coloque o seu número de WhatsApp aqui, com o código do país e DDD
            // Exemplo: 5516999998888 (55 = Brasil, 16 = DDD de São Carlos, 999998888 = seu número)
            const numeroWhatsapp = '5547999173270';

            // Pega os valores dos campos do formulário
            const nome = document.getElementById('nome').value;
            const email = document.getElementById('email').value;
            const mensagemProjeto = document.getElementById('mensagem').value;

            // Monta a mensagem que será enviada
            const mensagemFormatada = `
Olá! Gostaria de solicitar um orçamento da Day Print.

*Nome:* ${nome}
*E-mail:* ${email}

*Detalhes do Projeto:*
${mensagemProjeto}
            `;

            // Codifica a mensagem para ser usada em uma URL
            const mensagemCodificada = encodeURIComponent(mensagemFormatada.trim());

            // Cria o link final para o WhatsApp
            const urlWhatsapp = `https://wa.me/${numeroWhatsapp}?text=${mensagemCodificada}`;

            // Abre o link do WhatsApp em uma nova aba
            window.open(urlWhatsapp, '_blank');
        });