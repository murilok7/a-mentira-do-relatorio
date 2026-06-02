# A Mentira do Relatório

Jogo virtual simples sobre um dilema ético: mentir para proteger alguém ou dizer a verdade mesmo com consequências difíceis.

## Como abrir no computador

1. Extraia o arquivo ZIP.
2. Abra a pasta no VS Code.
3. Clique duas vezes no arquivo `index.html`.
4. O jogo vai abrir no navegador.

Não precisa instalar nada.

## Como editar textos

- A história, perguntas e alternativas estão no arquivo `script.js`.
- As cores e o visual estão no arquivo `style.css`.
- A estrutura da página está no arquivo `index.html`.

## Como funciona a pontuação

Cada alternativa soma 1 ponto para um perfil:

- Protetor
- Honesto Radical
- Neutro
- Mediador

No final, o jogo mostra o perfil com mais pontos.

Se der empate, o jogo usa como desempate a escolha mais recente entre os perfis empatados.

## Como publicar de graça com GitHub Pages

1. Crie uma conta no GitHub, se ainda não tiver.
2. Crie um novo repositório.
3. Envie estes arquivos para o repositório:
   - `index.html`
   - `style.css`
   - `script.js`
4. Vá em `Settings`.
5. Clique em `Pages`.
6. Em `Build and deployment`, escolha:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
7. Salve.
8. O GitHub vai gerar um link público para o jogo.

Importante: o arquivo principal precisa se chamar `index.html`.
