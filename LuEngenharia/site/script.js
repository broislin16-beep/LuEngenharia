// ===== Menu mobile =====
const botaoMenu = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');

botaoMenu.addEventListener('click', () => {
    const aberto = menu.classList.toggle('aberto');
    botaoMenu.setAttribute('aria-expanded', aberto);
});

// ===== Contador animado das métricas =====
const formatador = new Intl.NumberFormat('pt-BR');

const observador = new IntersectionObserver((itens) => {
    itens.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;

        observador.unobserve(target);

        const alvo = Number(target.dataset.alvo);
        const sufixo = target.dataset.sufixo || '';
        const inicio = performance.now();
        const duracao = 1200;

        function passo(agora) {
            const progresso = Math.min((agora - inicio) / duracao, 1);
            target.textContent = formatador.format(Math.round(alvo * progresso)) + sufixo;

            if (progresso < 1) {
                requestAnimationFrame(passo);
            }
        }

        requestAnimationFrame(passo);
    });
}, { threshold: 0.6 });

// Respeita a preferência de "reduzir movimento"
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.num').forEach((el) => observador.observe(el));
}

// ===== Formulário de contato (só existe em contato.html) =====
const formContato = document.getElementById('form-contato');

if (formContato) {
    const campos = ['nome', 'email', 'mensagem'];
    const mensagens = {
        nome: 'Informe seu nome.',
        email: 'Informe um e-mail válido, por exemplo nome@dominio.com.',
        mensagem: 'Descreva brevemente o que você precisa.'
    };

    formContato.addEventListener('submit', (evento) => {
        evento.preventDefault();
        let primeiroErro = null;

        campos.forEach((id) => {
            const campo = document.getElementById(id);
            const valor = campo.value.trim();
            const invalido = !valor || (id === 'email' && !/^\S+@\S+\.\S+$/.test(valor));

            document.getElementById('erro-' + id).textContent = invalido ? mensagens[id] : '';
            if (invalido && !primeiroErro) primeiroErro = campo;
        });

        if (primeiroErro) {
            primeiroErro.focus();
            return;
        }

        const assunto = 'Contato pelo site: ' + document.getElementById('servico').value;
        const corpo = 'Nome: ' + document.getElementById('nome').value.trim() +
            '\nE-mail: ' + document.getElementById('email').value.trim() +
            '\n\n' + document.getElementById('mensagem').value.trim();

        window.location.href = 'mailto:contato@luengenharia.com.br?subject=' +
            encodeURIComponent(assunto) + '&body=' + encodeURIComponent(corpo);
    });
}
