// Adicionamos um "ouvinte de eventos" para garantir que o código só rode quando o HTML estiver pronto
document.addEventListener('DOMContentLoaded', function() {
    
    // Busca o formulário pelo ID que colocamos no HTML
    const formContato = document.getElementById('formContato');

    // Se estivermos na página de contato, o formulário vai existir
    if (formContato) {
        formContato.addEventListener('submit', function(evento) {
            
            // Impede que a página recarregue (comportamento padrão do form)
            evento.preventDefault();

            // 1. Capturar os valores digitados pelo usuário
            const nome = document.getElementById('nome').value;
            const telefone = document.getElementById('telefone').value;
            const assunto = document.getElementById('assunto').value;
            const pergunta = document.getElementById('pergunta').value;

            // 2. Número da pousada (Coloque o número real aqui, com código do país 55 e DDD)
            const numeroPousada = "5573999999999"; // Exemplo de número da Bahia

            // 3. Montar o texto formatado para o WhatsApp
            // Usamos *texto* para negrito no WhatsApp
            const mensagem = `Olá, vim pelo site da Pousada!\n\n` +
                             `*Nome:* ${nome}\n` +
                             `*Telefone:* ${telefone}\n` +
                             `*Assunto:* ${assunto}\n\n` +
                             `*Mensagem:*\n${pergunta}`;

            // 4. Transformar o texto em um formato válido para URL (codificando espaços e acentos)
            const urlWhatsApp = `https://wa.me/${numeroPousada}?text=${encodeURIComponent(mensagem)}`;

            // 5. Redirecionar o usuário abrindo uma nova aba
            window.open(urlWhatsApp, '_blank');
        });
    }
});

document.addEventListener('DOMContentLoaded', function() {
    
    // Captura o novo formulário pelo ID
    const formDisponibilidade = document.getElementById('formDisponibilidade');

    if (formDisponibilidade) {
        formDisponibilidade.addEventListener('submit', function(evento) {
            
            evento.preventDefault();

            // 1. Capturar os valores
            const nome = document.getElementById('nome').value;
            const telefone = document.getElementById('telefone').value;
            const acomodacao = document.getElementById('acomodacao').value;
            
            // 2. Pegar as datas e formatar para o padrão brasileiro (DD/MM/AAAA)
            const checkinBruto = document.getElementById('checkin').value;
            const checkoutBruto = document.getElementById('checkout').value;
            
            // O comando split('-').reverse().join('/') inverte de 2026-10-21 para 21/10/2026
            const checkinFormatado = checkinBruto.split('-').reverse().join('/');
            const checkoutFormatado = checkoutBruto.split('-').reverse().join('/');

            // 3. Número da Pousada MB
            const numeroPousada = "5573999999999"; // Coloque o número real aqui

            // 4. Montar a mensagem profissional para o WhatsApp
            const mensagem = `Olá, vim pelo site da Pousada MB e gostaria de consultar a disponibilidade!\n\n` +
                             `*Nome:* ${nome}\n` +
                             `*Telefone:* ${telefone}\n` +
                             `*Acomodação:* ${acomodacao}\n` +
                             `*Check-in:* ${checkinFormatado}\n` +
                             `*Check-out:* ${checkoutFormatado}`;

            // 5. Enviar
            const urlWhatsApp = `https://wa.me/${numeroPousada}?text=${encodeURIComponent(mensagem)}`;
            window.open(urlWhatsApp, '_blank');
        });
    }
});