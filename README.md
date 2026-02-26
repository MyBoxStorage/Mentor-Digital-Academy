# Mentor Digital Academy

Uma landing page premium para uma plataforma de educação online especializada em Tráfego Pago, desenvolvida como parte do portfólio da **Global Landing**.

## Sobre o Projeto

A Mentor Digital Academy é uma demonstração de uma plataforma de ensino completa, com design sofisticado, animações fluidas e experiência de usuário impecável. Este projeto foi criado para demonstrar as capacidades da Global Landing em criar sites profissionais de alta conversão.

**Aviso Importante**: Esta é uma página de demonstração fictícia. Nenhuma compra real pode ser realizada.

## Stack Tecnológico

- **Next.js 14** - Framework React com Pages Router
- **Tailwind CSS v3** - Estilização utilitária
- **Framer Motion** - Animações de entrada e interações
- **GSAP + ScrollTrigger** - Animações baseadas em scroll
- **Swiper.js** - Carrossel de depoimentos
- **Vanilla Tilt** - Efeito 3D nos cards de instrutores
- **Lenis** - Scroll suave premium
- **Lottie React** - Animações de ícones

## Pré-requisitos

- Node.js 18+ 
- npm ou yarn

## Instalação

```bash
# Clone o repositório
git clone <url-do-repositorio>

# Entre no diretório
cd mentor-digital-academy

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

Acesse `http://localhost:3000` no seu navegador.

## Deploy na Vercel

1. Crie uma conta em [vercel.com](https://vercel.com)
2. Importe seu repositório do GitHub
3. A Vercel detectará automaticamente o projeto Next.js
4. Clique em "Deploy"

Para mais detalhes, consulte a [documentação oficial da Vercel](https://nextjs.org/docs/deployment).

## Personalização

### Cores Principais

As cores do projeto são definidas em `styles/globals.css` como variáveis CSS:

```css
:root {
  --bg-base: #0A0F1E;
  --bg-surface: #0F1629;
  --purple-primary: #7C3AED;
  --blue-royal: #1D4ED8;
  /* ... */
}
```

### Nome do Curso e Preços

Edite os componentes:
- `components/sections/Pricing.jsx` - Planos e preços
- `components/sections/Modules.jsx` - Nome do curso e módulos

### Fotos dos Instrutores

As fotos são carregadas do Unsplash. Para trocar, substitua as URLs em `components/sections/Instructors.jsx`.

### Vídeo do Hero

O vídeo do Hero está em `components/sections/Hero.jsx`. Altere a URL do embed do YouTube na propriedade `src` do iframe.

## Sobre a Global Landing

A **Global Landing** é uma agência especializada em criar landing pages e sites profissionais que convertem. Entregamos projetos de alta qualidade em apenas 14 dias.

🌐 [globallanding.com.br](https://globallanding.com.br)

## Licença

Este projeto é de uso exclusivo para demonstração do portfólio da Global Landing.

---

© 2024 Mentor Digital Academy. Todos os direitos reservados.
Desenvolvido por [Global Landing](https://globallanding.com.br)
