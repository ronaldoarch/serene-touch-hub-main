# Painel de Administração - Anavrin

## Visão Geral

O painel de administração da Anavrin é uma interface completa para gerenciar todo o conteúdo do site. Desenvolvido com React, TypeScript e Tailwind CSS, oferece uma experiência intuitiva e responsiva para administradores.

## Acesso

Para acessar o painel de administração:

1. Acesse o site principal
2. Clique no botão "Admin" no cabeçalho (tanto na versão desktop quanto mobile)
3. O painel abrirá em uma nova aba

**URL direta:** `http://localhost:8080/admin`

## Funcionalidades

### 1. Configurações Gerais
- **Título do Site**: Altere o título que aparece na aba do navegador
- **Descrição do Site**: Modifique a descrição para motores de busca
- **Redes Sociais**: Configure títulos e descrições para compartilhamento
- **Informações de Contato**: Email e telefone de contato

### 2. Gerenciar Terapeutas
- **Adicionar Terapeutas**: Crie novos perfis com foto, descrição e especialidades
- **Editar Terapeutas**: Modifique informações existentes
- **Remover Terapeutas**: Delete terapeutas da equipe
- **Especialidades**: Adicione/remova especialidades dinamicamente
- **Certificações**: Gerencie certificações profissionais
- **Destaque**: Marque terapeutas como destaque

### 3. Editor de Conteúdo
- **Seção Hero**: Título, subtítulo e descrição da página inicial
- **Seção Sobre**: Conteúdo sobre a clínica
- **Seção Serviços**: Descrição dos serviços oferecidos
- **Seção Terapeutas**: Texto de apresentação da equipe
- **Seção Galeria**: Descrição dos ambientes
- **Rodapé**: Informações do footer

### 4. Configurações de Localização
- **Endereço Completo**: Rua, bairro, cidade, estado e CEP
- **Informações de Contato**: Telefone, WhatsApp e email
- **Horários de Funcionamento**: Configure horários para cada dia da semana
- **Preview**: Visualize como as informações aparecem no site

### 5. Gerenciar Galeria
- **Adicionar Imagens**: URL ou upload de arquivo
- **Categorias**: Organize imagens por categorias (Ambientes, Equipe, Serviços, Detalhes)
- **Descrições**: Adicione textos alternativos para acessibilidade
- **Estatísticas**: Visualize quantidade de imagens por categoria
- **Remover Imagens**: Delete imagens da galeria

## Características Técnicas

### Tecnologias Utilizadas
- **React 18** com TypeScript
- **Tailwind CSS** para estilização
- **Shadcn/ui** para componentes
- **Lucide React** para ícones
- **React Router** para navegação

### Design Responsivo
- Interface adaptável para desktop, tablet e mobile
- Navegação por abas para organizar funcionalidades
- Cards organizados em grid responsivo
- Formulários intuitivos com validação

### Funcionalidades Avançadas
- **Preview em Tempo Real**: Visualize alterações antes de salvar
- **Notificações Toast**: Feedback visual para ações
- **Validação de Formulários**: Campos obrigatórios e formatos
- **Upload de Arquivos**: Suporte para imagens
- **Interface Intuitiva**: Ícones e labels descritivos

## Estrutura de Arquivos

```
src/
├── pages/
│   └── Admin.tsx                 # Página principal do painel
├── components/
│   └── admin/
│       ├── GeneralSettings.tsx   # Configurações gerais
│       ├── TherapistsManagement.tsx # Gerenciamento de terapeutas
│       ├── ContentEditor.tsx     # Editor de conteúdo
│       ├── LocationSettings.tsx  # Configurações de localização
│       └── GalleryManagement.tsx # Gerenciamento da galeria
└── hooks/
    └── use-toast.ts             # Hook para notificações
```

## Como Usar

### Primeira Configuração
1. Acesse o painel admin
2. Configure as informações básicas em "Configurações Gerais"
3. Adicione terapeutas em "Gerenciar Terapeutas"
4. Configure endereço e horários em "Configurações de Localização"
5. Personalize os textos em "Editor de Conteúdo"
6. Adicione imagens em "Gerenciar Galeria"

### Manutenção Regular
- Atualize informações de contato conforme necessário
- Adicione novos terapeutas quando contratados
- Atualize horários de funcionamento
- Adicione novas imagens à galeria
- Modifique textos conforme estratégia de marketing

## Próximas Funcionalidades

- [ ] Sistema de autenticação para administradores
- [ ] Backup automático das configurações
- [ ] Histórico de alterações
- [ ] Editor de imagens integrado
- [ ] Sistema de agendamento online
- [ ] Dashboard com estatísticas de visitantes
- [ ] Integração com redes sociais
- [ ] Sistema de notificações por email

## Suporte

Para dúvidas ou problemas com o painel admin, entre em contato com a equipe de desenvolvimento.

---

**Desenvolvido com ❤️ para a Anavrin** 