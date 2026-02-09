🎯 Objetivo
Este repositório contém uma atividade prática educacional focada na compreensão do comportamento da palavra-chave this no JavaScript — um dos conceitos mais desafiadores e frequentemente mal compreendidos da linguagem. Ideal para estudantes e desenvolvedores que desejam dominar contextos de execução, escopo e vinculação explícita/implícita.
📁 Estrutura do Projeto (Exemplo Típico)
(Baseado em padrões comuns para atividades deste tipo)
12345678910
atividade-this/
├── 📄 index.html       # Página para visualizar exemplos no navegador
├── 📁 js/
│   ├── exemplo1.js     # this em métodos de objeto
│   ├── exemplo2.js     # this em funções isoladas (global)
│   ├── exemplo3.js     # this com call()/apply()/bind()
│   ├── exemplo4.js     # this em arrow functions vs funções tradicionais
│   └── desafio.js      # Exercício prático para resolver
├── 📄 README.md        # Este arquivo
└── 📄 style.css        # Estilização básica para demonstração
⚠️ Nota: A estrutura exata pode variar. Verifique os arquivos reais no repositório após clonar.
🚀 Como Utilizar
Clone o repositório:
bash
12
git clone https://github.com/kaikemur/atividade-this.git
cd atividade-this
Execute:
Abra index.html diretamente no navegador para visualizar os exemplos interativos.
Ou execute os scripts via Node.js (ex: node js/exemplo1.js).
Edite os arquivos .js para testar variações e observar mudanças no comportamento do this.
Resolva o desafio:
Complete o código em js/desafio.js seguindo as instruções comentadas.
Compare sua solução com exemplos fornecidos ou discuta com colegas.
💡 Conceitos-Chave Abordados
Contexto
Comportamento do this
Método de objeto
Referencia o próprio objeto
Função isolada
window (navegador) / undefined (strict)
Arrow functions
Herda o this do escopo pai
call() / apply()
Define explicitamente o contexto
bind()
Cria função com this vinculado
Event listeners
Elemento DOM que dispara o evento
📚 Recursos Recomendados
MDN: this
JavaScript.info: Object methods, "this"
Vídeo: "What is this?" (Fun Fun Function)
👨‍💻 Autor
Desenvolvido por Kaikemur como material de apoio para estudos de JavaScript.
✨ Contribuições e sugestões são bem-vindas via Issues ou Pull Requests!
📜 Licença
Este projeto está disponível sob a licença MIT.
Veja o arquivo LICENSE para detalhes (se presente no repositório).
✨ Dica de estudo:
"Não decore regras — experimente! Altere os exemplos, adicione console.log(this), e observe como o contexto muda. A prática transforma conceitos abstratos em intuição."
🔍 Curiosidade: Em 2026, o this continua sendo tema recorrente em entrevistas técnicas e debates na comunidade JavaScript! 😄
