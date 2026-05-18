Plataforma front-end de vagas de emprego com cadastro, login e painel do usuário.


Grupo: Alexandre Brito, Fredson Rafael, Julia das Neves, Luma Cristina e Murilo de Assis


Descrição:

VagasNow é um sistema web front-end que simula uma plataforma de conexão entre candidatos e oportunidades de emprego.
O usuário pode se cadastrar com seus dados profissionais, fazer login e acessar um painel personalizado com suas informações e vagas recomendadas.



Tema — Sistema de Vagas de Emprego


Cadastro:
- Nome completo, e-mail e senha
- Área profissional (TI, Administração, Design, Marketing, Atendimento)
- Cargo desejado e nível de experiência
- LinkedIn (opcional)
- Validação de campos obrigatórios, e-mail e senhas iguais
- Dados salvos no localStorage

Login:
- Autenticação por e-mail e senha
- Verificação contra usuários cadastrados no localStorage
- Redirecionamento automático para o dashboard
- Proteção de rota: usuário já logado vai direto ao painel

Dashboard (Painel do Usuário)
- Saudação personalizada com primeiro nome
- Exibição de todos os dados cadastrados
- Vagas recomendadas
- Sidebar com navegação e informações do usuário

Logout
- Encerra a sessão e redireciona para a página inicial
- Remove o identificador do localStorage


Observações:
- Os dados são salvos apenas no navegador via localStorage.
- O sistema é totalmente responsivo para desktop.
- Todas as páginas estão conectadas e funcionais.
