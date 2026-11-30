# Pacioli — Manual do Usuário

O **Pacioli** é um simulador educacional de contabilidade empresarial. Ele permite criar
empresas fictícias, registrar operações por **partidas dobradas** e acompanhar os
relatórios contábeis — Livro Diário, Livro Razão, Balancete, Balanço Patrimonial e DRE —
além de controlar **estoque**, **ativos** e **depreciação**, tudo com contabilização
automática.

**Site:** <https://pacioli-web.pacioli-app.workers.dev>

---

## Índice

1. [Como entrar no site](#1-como-entrar-no-site)
2. [Criar e abrir uma empresa](#2-criar-e-abrir-uma-empresa)
3. [Conhecendo a tela](#3-conhecendo-a-tela)
4. [Usando cada módulo](#4-usando-cada-módulo)
5. [Perfis e permissões](#5-perfis-e-permissões)
6. [Regras importantes](#6-regras-importantes)
7. [Roteiro sugerido para a disciplina](#7-roteiro-sugerido-para-a-disciplina)
8. [Perguntas frequentes](#8-perguntas-frequentes)
9. [Para desenvolvedores](#9-para-desenvolvedores)

---

## 1. Como entrar no site

### Usar como visitante (sem cadastro)

1. Abra o site.
2. Escolha **Começar nova empresa** ou **Carregar planilha**.
3. Pronto: o sistema cria uma sessão de visitante e leva você ao painel.

É a forma mais rápida de usar o simulador. A sessão de visitante dura **7 dias** no mesmo
navegador: se você fechar e abrir o navegador dentro desse prazo, continua de onde parou.
Depois de 7 dias sem acesso, a sessão expira.

### Guardar os dados (recomendado)

Para não perder o trabalho quando a sessão expirar:

1. No menu lateral, clique em **Salvar meus dados** (o botão aparece apenas para visitantes).
2. Informe **nome completo**, **e-mail** e **senha** (mínimo de 8 caracteres).
3. Clique em **Salvar dados**.

Sua conta é criada a partir da própria sessão de visitante: **as empresas e os lançamentos
continuam os mesmos**. Depois disso, você pode entrar de qualquer navegador.

### Entrar em uma conta existente

1. Na página inicial, clique em **Já tem conta? Entrar**, ou acesse `/entrar`.
2. Informe o e-mail e a senha definidos ao salvar os dados.

### Criar uma conta do zero

1. Acesse o endereço do site acrescentando `/registrar`
   (ex.: `https://pacioli-web.pacioli-app.workers.dev/registrar`), ou clique em
   **Criar conta** na tela de entrada.
2. Informe **nome completo**, **e-mail** e **senha** (mínimo de 8 caracteres).
3. **Alunos:** deixe o campo *Código de convite* em branco.
4. **Professores:** informe o código de convite fornecido pela instituição. Sem o código,
   o cadastro de professor não é aceito.
5. Ao concluir, você é levado para **Minhas Empresas**.

### Confirmar o e-mail

Logo após criar a conta (ou clicar em **Salvar meus dados**), o Pacioli envia um
e-mail de boas-vindas com o botão **Confirmar e-mail**.

1. Abra o e-mail e clique em **Confirmar e-mail** (o link vale por 24 horas).
2. A página de confirmação avisa quando o e-mail está validado.

A confirmação **não bloqueia o uso do sistema** — você entra normalmente mesmo
sem confirmar. Ela serve para provar que o endereço existe e liberar a
recuperação de senha. Enquanto não confirmar, o painel mostra uma faixa discreta
com o botão **Reenviar e-mail**.

> Não recebeu? Confira a caixa de spam e confirme se o endereço foi digitado
> corretamente. Você pode pedir um novo envio pelo botão da faixa no painel.

### Esqueci minha senha

1. Na tela **Entrar**, clique em **Esqueci minha senha** (ou acesse `/recuperar-senha`).
2. Informe o e-mail da conta e clique em **Enviar instruções**.
3. Abra o e-mail e clique em **Criar nova senha**. O link vale por **1 hora** e só
   pode ser usado uma vez.
4. Escolha a nova senha (mínimo de 8 caracteres) e entre com ela.

Por segurança, a tela sempre responde “se este e-mail estiver cadastrado…”,
sem revelar se o endereço existe no sistema.

---

## 2. Criar e abrir uma empresa

A criação foi pensada para ser rápida: na primeira tela você informa apenas o essencial.
O período contábil e o capital social são definidos no passo seguinte, chamado de
**abertura**.

### 2.1 Criar a empresa

1. No menu, abra **Minhas Empresas**.
2. Clique em **Nova empresa**.
3. Informe:
   - **Nome da empresa** — obrigatório;
   - **Segmento** — Comércio, Serviços, Indústria ou Outros.
4. Clique em **Criar e continuar**.

A empresa é criada como **Abertura pendente**. O cartão mostra **“A definir na abertura”**
no lugar do capital, porque esses dados ainda serão informados.

### 2.2 Concluir a abertura

O assistente abre automaticamente. Ele tem dois passos.

**Passo 1 de 2 — Período contábil e capital**

- **Nome do período** — por exemplo, `Exercício 2026`;
- **Início** e **Fim** — as datas do exercício;
- **Capital social integralizado** — o valor em dinheiro colocado na empresa.

Clique em **Continuar**.

**Passo 2 de 2 — Patrimônio inicial (opcional)**

Aqui você pode registrar bens, direitos e obrigações que a empresa já possui na abertura,
como dinheiro em caixa, estoque, duplicatas a receber ou fornecedores a pagar.

Para cada item:

1. Escolha o **tipo**: Bem, Direito ou Obrigação;
2. Selecione a **conta contábil**;
3. Informe o **valor**;
4. Use **Adicionar item** para incluir mais linhas.

O resumo mostra o capital social, o patrimônio inicial líquido e o caixa restante. Se o
patrimônio inicial superar o capital, aumente o capital social.

Clique em **Concluir abertura**.

### 2.3 O que acontece depois da abertura

- A empresa passa para o status **Ativa**.
- O capital social e a data de início ficam gravados na empresa.
- O sistema lança automaticamente:
  - **Débito em Caixa** e **Crédito em Capital Social** no valor do capital;
  - os lançamentos dos bens, direitos e obrigações informados, quando houver.

Esses lançamentos já aparecem no **Livro Diário**.

### 2.4 Selecionar a empresa com que vai trabalhar

Você pode ter várias empresas. No cartão de cada uma, clique em **Selecionar**. O nome da
empresa ativa aparece no topo da tela, e todos os módulos passam a mostrar os dados dela.
Cada empresa tem seus próprios lançamentos, contas, produtos e ativos.

---

## 3. Conhecendo a tela

O menu lateral é organizado em cinco grupos:

| Grupo | Itens |
| --- | --- |
| **Visão geral** | Painel |
| **Livros contábeis** | Livro Diário, Livro Razão |
| **Demonstrações** | Balancete, Balanço Patrimonial, DRE |
| **Operações** | Estoque, Ativos, Depreciação |
| **Cadastros** | Plano de Contas, Clientes e Fornecedores, Minhas Empresas, Importar Planilha, Configurações |

No topo da tela ficam o nome da empresa ativa, o botão **Exportar balancete** e o botão
**Sair**. Quando o usuário é professor em uma empresa compartilhada, aparece o aviso
**Modo leitura**. No rodapé do menu lateral, visitantes veem o botão **Salvar meus dados**,
que transforma a sessão em conta permanente.

---

## 4. Usando cada módulo

### 4.1 Painel

É a visão geral da empresa ativa. Mostra:

- totais de **Ativo**, **Passivo** e **Patrimônio Líquido**;
- receita, despesas e resultado do exercício;
- valor do estoque;
- gráficos de receitas × despesas e da composição do balanço;
- últimos lançamentos e movimentações;
- atalhos para todos os módulos da disciplina.

Use o Painel para conferir rapidamente se os números estão coerentes antes de fechar o
período.

### 4.2 Minhas Empresas

Lista todas as empresas às quais você tem acesso. Em cada cartão você vê:

- nome, segmento e status (**Abertura pendente** ou **Ativa**);
- data de abertura e capital social;
- seu papel na empresa.

Ações disponíveis:

- **Selecionar** — passa a trabalhar com aquela empresa;
- **Concluir abertura** — aparece apenas para empresas com abertura pendente;
- **Nova empresa** — inicia o cadastro de outra empresa.

### 4.3 Livro Diário

É o registro cronológico de todas as operações.

**Para registrar um lançamento:**

1. Clique em **Novo lançamento**.
2. Informe a **Data** e o **Histórico** (a descrição da operação).
3. Adicione as partidas: escolha a **conta**, informe o valor em **Débito** ou **Crédito**.
   Use **Linha** para incluir mais partidas.
4. O rodapé do quadro mostra os totais de débito (D) e crédito (C). O botão só libera quando
   os dois lados são iguais.
5. Clique em **Registrar lançamento**. O lançamento recebe um número automático.

**Filtros:** data inicial (**De**), data final (**Até**) e conta contábil.

**Exportação:** botões **Excel** e **PDF**.

**Estorno:** lançamentos não podem ser excluídos. Para corrigir, use a ação de **estorno**
e informe o motivo. O sistema cria o lançamento inverso e mantém o histórico.

Cada lançamento mostra a origem: Manual, Abertura, Compra, Venda, Depreciação, Encerramento,
Estorno etc. Isso ajuda a entender de onde o valor veio.

### 4.4 Livro Razão

Mostra a movimentação e o saldo de **uma conta por vez**, em ordem cronológica.

1. Selecione a **Conta contábil**.
2. Ajuste o período em **De** e **Até**, se quiser.
3. Confira o saldo inicial, as movimentações e o saldo final.
4. Exporte em **Excel** ou **PDF**.

### 4.5 Balancete

Confere débitos, créditos e saldos de todas as contas analíticas no período.

1. Informe **De** e **Até**.
2. Confira o indicador **Equilibrado**. Se aparecer **Divergência**, há algo errado nos
   lançamentos.
3. Exporte em **Excel** ou **PDF**.

### 4.6 Balanço Patrimonial

Mostra a posição da empresa em uma data:

- **Ativo** — circulante e não circulante;
- **Passivo** — circulante e não circulante;
- **Patrimônio Líquido**.

1. Escolha a **Data-base**.
2. Confira o indicador de equilíbrio entre Ativo e Passivo + Patrimônio Líquido.
3. Exporte em **Excel** ou **PDF**.

### 4.7 DRE — Demonstração do Resultado do Exercício

Mostra receitas, custos e despesas até o resultado do exercício.

1. Informe o período em **De** e **Até**.
2. Se quiser, marque **Comparar com período anterior**.
3. Analise a estrutura do resultado e a composição por conta.
4. Exporte em **Excel** ou **PDF**.

**Encerrar o exercício:** quando o período estiver correto e revisado, clique em
**Encerrar** e confirme a data do encerramento. O sistema:

- zera as contas de resultado (receitas, custos e despesas);
- transfere o resultado para o Patrimônio Líquido;
- marca o período como **Encerrado**.

O encerramento gera lançamentos e não deve ser feito antes de conferir o Balancete e o
Balanço.

### 4.8 Estoque

Controla produtos e movimentações com **custo médio ponderado móvel**, tudo contabilizado.

**Cadastrar um produto:**

1. Clique em **Novo produto**.
2. Informe código, nome, categoria, unidade, estoque mínimo e preço de venda.
3. Escolha a **conta de estoque** e, se desejar, as contas de **receita** e **CMV**.
4. Salve.

**Registrar uma movimentação:**

1. Clique em **Nova movimentação**.
2. Escolha o **tipo**: Compra, Venda, Entrada (ajuste), Saída (ajuste), Devolução de venda
   ou Devolução de compra.
3. Selecione o **produto**, a **data** e a **quantidade**.
4. Informe o valor unitário ou total, conforme o tipo.
5. Preencha forma de pagamento, documento, cliente ou fornecedor, se aplicável.
6. Salve. O sistema gera os lançamentos contábeis e atualiza o custo médio.

**Estorno:** movimentações podem ser estornadas com motivo.

**Exportação:** **Excel** e **PDF**.

### 4.9 Ativos

Gerencia o imobilizado da empresa.

**Adquirir um ativo:**

1. Clique em **Aquisição de ativo**.
2. Informe código, nome, categoria, data e valor de aquisição.
3. Defina a **vida útil em meses** e o **valor residual**.
4. Escolha a forma de aquisição e o pagamento.
5. Salve. A aquisição é contabilizada automaticamente.

**Depreciar o mês:** use o botão **Depreciar mês** (ou a página **Depreciação**).

**Dar baixa:** selecione o ativo e informe a data da baixa, o valor recebido e a forma de
recebimento. O sistema apura e contabiliza o ganho ou a perda.

### 4.10 Depreciação

1. Escolha o **Ano** e o **Mês**.
2. Confira a prévia: ativos elegíveis, valor de cada um e total do mês.
3. Clique em **Contabilizar depreciação**.
4. Acompanhe o histórico e a depreciação acumulada por ativo.

A depreciação usa o método **linear**. Se uma depreciação for estornada, o mês pode ser
recontabilizado.

### 4.11 Plano de Contas

Mostra a estrutura de contas da empresa.

- Contas marcadas como **sistema** alimentam a escrituração automática; evite alterá-las.
- Use **Nova conta** ou **Adicionar conta filha** para incluir contas.
- É possível editar e excluir contas que não estejam em uso.
- Exporte o plano em **Excel** ou **PDF**.

### 4.12 Clientes e Fornecedores

Cadastro usado nas movimentações de estoque e nas aquisições de ativos.

1. Escolha a aba **Clientes** ou **Fornecedores**.
2. Clique em **Novo cadastro**.
3. Informe tipo, nome, CNPJ/CPF, telefone, e-mail e endereço.
4. Salve.

### 4.13 Importar Planilha

Cria a empresa e conclui a abertura a partir de um arquivo `.xlsx` ou `.csv`.

1. Informe os dados da empresa: nome, segmento, data de abertura e capital inicial.
2. Escolha a planilha com as colunas **Tipo · Conta · Descrição · Valor**.
3. Use o link **Baixar planilha modelo** para ver o formato correto.
4. Clique em **Importar e concluir abertura**.

Tipos aceitos: **BEM**, **DIREITO** e **OBRIGACAO**. A conta deve ser o código do plano de
contas (ex.: `1.1.1.01`).

### 4.14 Configurações

Reúne três abas:

- **Dados da empresa** — razão social, nome fantasia, CNPJ, segmento, cidade e UF;
- **Períodos** — lista os períodos contábeis e permite criar um **Novo período**;
- **Membros** — o proprietário pode convidar outras pessoas pelo e-mail. A pessoa convidada
  precisa já ter uma conta no site.

Períodos não podem se sobrepor. Depois que um período tem lançamentos, suas datas não podem
ser alteradas. Períodos encerrados não podem ser excluídos.

---

## 5. Perfis e permissões

| Perfil | O que pode fazer |
| --- | --- |
| **Aluno** | Cria e gerencia as próprias empresas, lança, exporta e encerra períodos. |
| **Professor** | Acessa as empresas compartilhadas com ele em **modo leitura**: consulta e exporta, mas não altera. |
| **Administrador** | Acessa todas as empresas do sistema. |

O convite de membros é feito em **Configurações → Membros**, pelo proprietário da empresa.

---

## 6. Regras importantes

- **Partidas dobradas:** todo lançamento precisa ter débitos e créditos de mesmo valor.
- **Lançamentos não são excluídos:** use **estorno** com motivo.
- **Períodos não se sobrepõem:** cada data pertence a um único período.
- **Datas de período com lançamentos não mudam:** para corrigir, reabra ou ajuste por
  lançamento.
- **Período encerrado não é excluído.**
- **Empresa em abertura pendente** não recebe lançamentos comuns até a abertura ser
  concluída.
- **Valores em reais (R$)** e datas no formato **dd/mm/aaaa**.
- **Cada empresa é isolada:** os dados de uma não aparecem nas outras.

---

## 7. Roteiro sugerido para a disciplina

Uma ordem possível para construir o trabalho completo:

1. Criar a empresa e concluir a abertura com capital social.
2. Cadastrar o plano de contas (se precisar de contas específicas).
3. Cadastrar clientes e fornecedores.
4. Cadastrar produtos e registrar compras e vendas no **Estoque**.
5. Adquirir ativos e contabilizar a **Depreciação** mensal.
6. Registrar os demais lançamentos no **Livro Diário**.
7. Conferir **Livro Razão**, **Balancete** e **Balanço**.
8. Analisar a **DRE**.
9. **Encerrar o período**.
10. Exportar os relatórios em Excel ou PDF.

---

## 8. Perguntas frequentes

**A primeira tela demora para carregar. É normal?**
Sim. O site usa hospedagem gratuita; depois de um período sem uso, a primeira chamada pode
levar até cerca de um minuto. Nas seguintes, a navegação fica normal.

**Onde vejo os lançamentos gerados automaticamente?**
No **Livro Diário**, com a origem indicada (Abertura, Compra, Venda, Depreciação etc.).

**Como corrijo um lançamento errado?**
Abra o lançamento no **Livro Diário** e use **estorno**, informando o motivo. Depois, faça o
lançamento correto.

**Posso mudar as datas do período?**
Somente enquanto o período não tiver lançamentos e não estiver encerrado.

**Como fecho o exercício?**
Na **DRE**, com o período revisado, clique em **Encerrar**.

**Perdi o acesso à sessão de visitante. E agora?**
Sessões de visitante duram 7 dias no mesmo navegador e não podem ser recuperadas depois de
expirarem. Para evitar, use **Salvar meus dados** no menu lateral antes do prazo.

**Fechei o navegador. Perco o que fiz?**
Não, se reabrir no mesmo navegador dentro de 7 dias. A sessão fica guardada no navegador.
Para manter o trabalho por mais tempo, clique em **Salvar meus dados** e crie sua conta.

**Qual a diferença entre visitante e conta?**
O visitante usa o site sem cadastro, mas a sessão expira em 7 dias. A conta é permanente e
pode ser acessada de qualquer navegador pela tela **Entrar**.

**Preciso confirmar o e-mail para usar o sistema?**
Não. O login funciona normalmente sem a confirmação. Confirmar o e-mail libera a
recuperação de senha e evita problemas com endereço digitado errado.

**Esqueci minha senha. Como recupero?**
Na tela **Entrar**, clique em **Esqueci minha senha**, informe o e-mail da conta e siga o
link recebido (válido por 1 hora). Se o e-mail não chegar, confira o spam e tente novamente.

**Não recebi o e-mail de confirmação. E agora?**
Confira a caixa de spam. No painel, use **Reenviar e-mail** na faixa de aviso. Contas de
visitante não têm e-mail: primeiro clique em **Salvar meus dados**.

**Posso ter mais de uma empresa?**
Sim. Crie quantas precisar em **Minhas Empresas** e use **Selecionar** para alternar.

---

## 9. Para desenvolvedores

O projeto é um monorepo com `backend/` (API) e `frontend/` (site). As instruções de
instalação local e publicação gratuita estão em [DEPLOY.md](DEPLOY.md).

Resumo para rodar localmente:

```bash
# API
cd backend
npm install
npx prisma migrate dev
npm run prisma:seed
npm run start:dev

# Site
cd frontend
npm install
npm run dev
```

O site fica em `http://localhost:3000` e a API em `http://localhost:4000/api`.
