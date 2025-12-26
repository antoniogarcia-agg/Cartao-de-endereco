# Cartão de Endereço

🔗 **Live Demo:** https://cartao-de-endereco.vercel.app

Aplicação desenvolvida em **React** que gera um cartão de endereço a partir de um **CEP brasileiro**, utilizando a API pública **ViaCEP**.

O usuário informa o CEP, o número do endereço e um complemento opcional. A aplicação consulta o ViaCEP e exibe os dados retornados (logradouro, bairro, cidade e UF).

---

## Funcionalidades

- Entrada de CEP com formatação automática
- Validação de CEP com 8 dígitos
- Consulta ao serviço ViaCEP
- Verificação de CEP inexistente
- Exibição de endereço completo
- Indicador de carregamento durante a requisição
- Exibição de mensagens de erro

---

## Estrutura do Projeto

- **App.jsx**  
  Mantém os estados principais da aplicação, realiza validações e executa a consulta à API.

- **Inputs.jsx**  
  Contém os campos de entrada de dados e o botão de envio.

- **Outputs.jsx**  
  Responsável pela exibição do cartão de endereço a partir dos dados recebidos.

---

## API Utilizada

**ViaCEP**
