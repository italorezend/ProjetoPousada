'use strict';

document.addEventListener('DOMContentLoaded', () => {
    const WHATSAPP_OFICIAL = '5561995641608';

    // Remove caracteres de controle invisíveis, espaços extras e limita o tamanho
    function limparTexto(valor, limite) {
        return String(valor || '')
            .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
            .trim()
            .slice(0, limite);
    }

    // Retorna a data atual no fuso local (YYYY-MM-DD), evitando virada antecipada em UTC
    function obterDataLocalHoje() {
        const agora = new Date();
        const ano = agora.getFullYear();
        const mes = String(agora.getMonth() + 1).padStart(2, '0');
        const dia = String(agora.getDate()).padStart(2, '0');
        return `${ano}-${mes}-${dia}`;
    }

    // Soma 1 dia a uma data YYYY-MM-DD sem risco de erro de fuso horário
    function somarUmDia(dataISO) {
        const [ano, mes, dia] = dataISO.split('-').map(Number);
        const data = new Date(ano, mes - 1, dia + 1);
        const a = data.getFullYear();
        const m = String(data.getMonth() + 1).padStart(2, '0');
        const d = String(data.getDate()).padStart(2, '0');
        return `${a}-${m}-${d}`;
    }

    // Valida e converte YYYY-MM-DD para DD/MM/AAAA
    function formatarDataBR(dataISO) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(dataISO)) return null;
        const [ano, mes, dia] = dataISO.split('-');
        return `${dia}/${mes}/${ano}`;
    }

    // Abre o WhatsApp com proteção de aba e fallback caso pop-ups sejam bloqueados
    function abrirWhatsApp(mensagem) {
        const urlWhatsApp = `https://wa.me/${WHATSAPP_OFICIAL}?text=${encodeURIComponent(mensagem)}`;
        const novaAba = window.open(urlWhatsApp, '_blank', 'noopener,noreferrer');

        if (!novaAba) {
            window.location.href = urlWhatsApp;
        }
    }

    // ======================================================================
    // 1. Formulário de Contato (contato.html)
    // ======================================================================
    const formContato = document.getElementById('formContato');

    if (formContato) {
        const nomeInput = document.getElementById('nome');
        const assuntoInput = document.getElementById('assunto');
        const perguntaInput = document.getElementById('pergunta');

        [nomeInput, perguntaInput].forEach((campo) => {
            campo.addEventListener('input', () => campo.setCustomValidity(''));
        });

        formContato.addEventListener('submit', (evento) => {
            evento.preventDefault();

            const nome = limparTexto(nomeInput.value, 80);
            const assunto = limparTexto(assuntoInput.value, 60);
            const pergunta = limparTexto(perguntaInput.value, 600);

            if (!nome) {
                nomeInput.setCustomValidity('Por favor, informe seu nome.');
                nomeInput.reportValidity();
                return;
            }

            if (!pergunta) {
                perguntaInput.setCustomValidity('Por favor, escreva sua dúvida.');
                perguntaInput.reportValidity();
                return;
            }

            if (!assunto) return;

            const mensagem =
                `Olá! Vim pelo site do Residencial Balmar.\n\n` +
                `*Nome:* ${nome}\n` +
                `*Assunto:* ${assunto}\n\n` +
                `*Mensagem:*\n${pergunta}`;

            abrirWhatsApp(mensagem);
        });
    }

    // ======================================================================
    // 2. Formulário de Disponibilidade (disponibilidade.html)
    // ======================================================================
    const formDisponibilidade = document.getElementById('formDisponibilidade');

    if (formDisponibilidade) {
        const nomeInput = document.getElementById('nome');
        const acomodacaoInput = document.getElementById('acomodacao');
        const checkinInput = document.getElementById('checkin');
        const checkoutInput = document.getElementById('checkout');

        const hoje = obterDataLocalHoje();
        checkinInput.min = hoje;
        checkoutInput.min = somarUmDia(hoje);

        nomeInput.addEventListener('input', () => nomeInput.setCustomValidity(''));

        checkinInput.addEventListener('change', () => {
            checkinInput.setCustomValidity('');
            checkoutInput.setCustomValidity('');

            if (/^\d{4}-\d{2}-\d{2}$/.test(checkinInput.value)) {
                const diaSeguinte = somarUmDia(checkinInput.value);
                checkoutInput.min = diaSeguinte;

                if (checkoutInput.value && checkoutInput.value <= checkinInput.value) {
                    checkoutInput.value = '';
                }
            } else {
                checkoutInput.min = somarUmDia(hoje);
            }
        });

        checkoutInput.addEventListener('change', () => {
            checkoutInput.setCustomValidity('');
        });

        formDisponibilidade.addEventListener('submit', (evento) => {
            evento.preventDefault();

            const nome = limparTexto(nomeInput.value, 80);
            const acomodacao = limparTexto(acomodacaoInput.value, 60);
            const checkinBruto = checkinInput.value;
            const checkoutBruto = checkoutInput.value;

            if (!nome) {
                nomeInput.setCustomValidity('Por favor, informe seu nome.');
                nomeInput.reportValidity();
                return;
            }

            if (!acomodacao) return;

            const checkinFormatado = formatarDataBR(checkinBruto);
            const checkoutFormatado = formatarDataBR(checkoutBruto);

            if (!checkinFormatado || checkinBruto < hoje) {
                checkinInput.setCustomValidity('A data de check-in deve ser hoje ou uma data futura.');
                checkinInput.reportValidity();
                return;
            }

            if (!checkoutFormatado || checkoutBruto <= checkinBruto) {
                checkoutInput.setCustomValidity('A data de check-out deve ser posterior ao check-in.');
                checkoutInput.reportValidity();
                return;
            }

            const mensagem =
                `Olá! Vim pelo site do Residencial Balmar e gostaria de consultar a disponibilidade.\n\n` +
                `*Nome:* ${nome}\n` +
                `*Acomodação:* ${acomodacao}\n` +
                `*Check-in:* ${checkinFormatado}\n` +
                `*Check-out:* ${checkoutFormatado}`;

            abrirWhatsApp(mensagem);
        });
    }
});
