# 🏖️ Pousada MB — Porto Seguro / BA

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap_5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)

Página web institucional desenvolvida para apresentar a **Pousada MB**, localizada em Porto Seguro - BA. O projeto foi projetado como um MVP (Produto Mínimo Viável) no modelo "Vitrine + WhatsApp", garantindo alta performance, design responsivo e facilidade de contato direto para reservas.

---

## 🚀 Funcionalidades

- **Design Tropical & Responsive:** Layout otimizado para dispositivos móveis e desktop, utilizando a paleta de cores verde-mato com efeitos *Glassmorphism*.
- **Páginas Dedicadas:**
  - **Início (`index.html`):** Apresentação geral, sobre a pousada, amostra dos kits, estrutura e mapa.
  - **Estrutura (`estrutura.html`):** Detalhes da infraestrutura com carrossel interativo de fotos e lista de comodidades.
  - **Acomodações (`acomodacoes.html`):** Apresentação individual dos kits (Kit Márcia, Kit Marta, Kit Marlene, Kit Carlos) com carrosséis dedicados e âncoras diretas.
  - **Localização (`localizacao.html`):** Mapa interativo via Google Maps, tabela de distâncias para pontos turísticos e seção sobre a cidade de Porto Seguro.
- **Integração com WhatsApp:**
  - Formulário dinâmico para dúvidas gerais (`contato.html`).
  - Formulário para checagem de datas de Check-in/Check-out (`disponibilidade.html`) com formatação automática de mensagem enviada via API do WhatsApp.
- **Navegação Fluida:** Suporte a carrosséis automáticos e navegação por âncoras.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5:** Estruturação semântica voltada para acessibilidade e SEO.
- **CSS3:** Estilização personalizada, layout híbrido em **CSS Grid** e **Flexbox**, variáveis de ambiente CSS (`:root`) e efeitos visuais modernos.
- **JavaScript (Vanilla):** Captura de dados de formulários, manipulação do DOM e formatação de datas (DD/MM/AAAA) para URL Encoding.
- **Bootstrap 5 (CDN):** Componentes utilitários (Carrosséis, Grid Responsivo, Formulários e Botões).

---

## 📂 Estrutura de Arquivos

```text
/pousada-mb
│
├── index.html            # Página inicial (Hero, Sobre, Acomodações, Estrutura, Mapa)
├── estrutura.html        # Página dedicada à estrutura da pousada
├── acomodacoes.html      # Página dedicada aos detalhes de cada kit
├── localizacao.html      # Página dedicada à localização e distâncias
├── contato.html          # Formulário de dúvidas gerais
├── disponibilidade.html  # Formulário de verificação de datas
│
├── css/
│   └── style.css         # Estilização personalizada, variáveis e Glassmorphism
│
├── js/
│   └── main.js           # Lógica de integração com WhatsApp e carrosséis
│
└── assets/
    ├── img/              # Fotos dos kits, estrutura, plano de fundo e ícones
    └── icons/            # Ícones do projeto
