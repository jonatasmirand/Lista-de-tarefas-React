# 📝 To-do List Avançado com React

Uma aplicação moderna de lista de tarefas desenvolvida com **React + Vite**, utilizando **Context API**, **hooks customizados**, **Tailwind CSS** e integração com **CRUD API externa** para persistência de dados.

---

## 🚀 Funcionalidades

- ✅ Adicionar uma nova tarefa
- ✅ Marcar tarefa como concluída ou pendente
- ✅ Remover tarefa
- ✅ Filtrar tarefas: todas | pendentes | concluídas
- ✅ Armazenamento de dados via API externa (`crudcrud.com`)
- ✅ Interface responsiva com **Tailwind CSS**
- ✅ Código otimizado com `useMemo`, `React.memo` e organização modular

---


## 📂 Estrutura de Pastas

src/
│
├── components/
│ └── App.jsx # Componente principal
│
├── context/
│ ├── TarefasContext.jsx # Criação do contexto
│ └── TarefasProvider.jsx # Provider com lógica de estado global
│
├── hooks/
│ ├── useFiltro.jsx # Hook customizado para filtros
│ └── useTarefas.jsx # Hook para consumir o contexto
│
├── index.css # Estilos globais com Tailwind
└── main.jsx # Ponto de entrada da aplicação
└── Tarefas.jsx 

markdown
Copiar
Editar

---

## 🛠️ Tecnologias Utilizadas

- [React](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Context API](https://reactjs.org/docs/context.html)
- [CRUD CRUD API](https://crudcrud.com/)
- [React Hooks (useState, useEffect, useMemo, useContext)](https://reactjs.org/docs/hooks-intro.html)

---

## 🧪 Instalação e Execução

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/todo-react-avancado.git
cd my-app
2. Instale as dependências
bash
Copiar
Editar
npm install
3. Configure sua URL da API
Edite a constante API_URL em TarefasProvider.jsx com sua URL do crudcrud.com:

js
Copiar
Editar
const API_URL = 'https://crudcrud.com/api/SUA-CHAVE-UNICA/tarefas';
⚠️ Importante: a URL da API expira após 24 horas se for gratuita.

4. Execute o projeto
bash
Copiar
Editar
npm run dev
Acesse em http://localhost:5173

✨ Melhorias Futuras
✅ Animações com Framer Motion

⌛ Persistência offline (localStorage)

⌛ Autenticação de usuário

⌛ Backend próprio (Express ou Firebase)

⌛ Testes automatizados

📄 Licença
Este projeto está licenciado sob a Licença MIT. Veja o arquivo LICENSE para mais detalhes.

👨‍💻 Autor
Jonatas Miranda
