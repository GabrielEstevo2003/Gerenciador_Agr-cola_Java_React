# 🌱 Sistema de Gerenciamento Agrícola

Projeto desenvolvido como **Trabalho de Conclusão de Curso (TCC)** do curso de **Sistemas de Informação**, com foco na criação de um **sistema de gerenciamento agrícola**, voltado ao apoio à tomada de decisão, organização de informações e gestão de atividades no contexto do agronegócio.

O sistema integra **backend em Java (Spring Boot)** e **frontend em React**, utilizando boas práticas de desenvolvimento, autenticação segura e arquitetura baseada em API REST.

## 🎯 Objetivo do Projeto

Desenvolver uma aplicação que auxilie produtores rurais e gestores agrícolas no controle e organização de informações, como:

- Mapas agrícolas
- Insumos
- Veículos (Tratores, Caminhões, Colheitadeiras, etc)
- Seções da propriedade
- Atividades Agricolas (Colheita, Plantio, Gradagem, etc)
- Histórico de atividades agrícolas
- Informações climáticas
- Insights estratégicos gerados pela IA do Gemini
- Usuários

O sistema busca contribuir para uma gestão mais eficiente, organizada e orientada a dados, alinhando-se aos conceitos de **agricultura de precisão** e **transformação digital no agronegócio**.

## 🧩 Arquitetura do Sistema

O projeto é dividido em dois módulos principais:

### 🔹 Backend
- API REST desenvolvida com **Spring Boot**
- Responsável por regras de negócio, segurança, persistência e integrações
- Comunicação com APIs externas (OpenWeather e Gemini)

### 🔹 Frontend
- Interface web desenvolvida em **React**
- Consome a API REST do backend
- Interface moderna e responsiva com **Material UI**

## 🛠️ Tecnologias Utilizadas

### Backend
- Java 17+
- Spring Boot
- Spring Security
- JWT (JSON Web Token)
- MongoDB
- Firebase Storage
- Maven
- API REST

### Frontend
- React
- JavaScript / TypeScript
- Material UI (MUI)
- Axios
- Node.js / npm

### Outras Ferramentas
- Git & GitHub
- Postman

## 🔐 Segurança

- Autenticação baseada em **JWT**
- Proteção de endpoints sensíveis
- Arquivos sensíveis e credenciais **não versionados** no repositório

---

## ☁️ Armazenamento de Arquivos

- Utilização do **Firebase Storage** para armazenamento de arquivos de mapas (ZIP)
- Cada arquivo possui metadados associados (URL, tamanho, data de upload)
- URLs permanentes para download controlado

---

## 📂 Estrutura do Repositório

/
├── Backend_Gerenciador_Agricola/
│   └── (Spring Boot API)
├── FrontEnd_Gerenciador_Agricola/
│   └── (React Application)
├── README.md
└── .gitignore

🚀 Como Executar o Projeto

Pré-requisitos:
- Java 17+
- Node.js
- MongoDB
- Conta no Firebase (para Storage)
- Git

Backend
1. cd Backend_Gerenciador_Agricola
2. mvn spring-boot:run

Frontend
1. cd FrontEnd_Gerenciador_Agricola/frontend_gerenciador_agricola
2. npm install
3. npm start

📌 Observações Importantes:
Arquivos como node_modules, target e credenciais sensíveis não fazem parte do repositório.
Para executar o projeto corretamente, é necessário configurar:
- Variáveis de ambiente
- Arquivo de credenciais do Firebase
- Conexão com o MongoDB

📈 Possíveis Evoluções Futuras:
- Dashboards analíticos mais avançados
- Integração com serviços climáticos em tempo real
- Uso de Big Data e plataformas como Databricks
- Integração mais profunda com ferramentas de BI
- Deploy completo em ambiente cloud (Azure)

👨‍💻 Autor
Gabriel Aparecido Cespedes Estevo
Graduando em Sistemas de Informação

LinkedIn: https://www.linkedin.com/in/gabriel-estevo
GitHub: https://github.com/GabrielEstevo2003

📄 Licença
Projeto de caráter acadêmico, desenvolvido para fins educacionais.
