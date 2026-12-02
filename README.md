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

1. Na página inicial, clique em **Entrar na conta**, ou acesse `/entrar`.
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

Se você já estiver usando uma sessão de visitante e informar um código de convite, o sistema
cria uma conta de professor separada: os dados da sessão de visitante **não** são
transferidos. Se o objetivo for manter o trabalho já feito na sessão de visitante, conclua
antes o cadastro pelo botão **Salvar meus dados** (como aluno).

### Confirmar o e-mail

Logo após criar a conta (ou clicar em **Salvar meus dados**), o Pacioli envia um
e-mail de boas-vindas com o botão **Confirmar e-mail**.

1. Abra o e-mail e clique em **Confirmar e-mail** (o link vale por 24 horas).
2. A página de confirmação avisa quando o e-mail está validado.

A confirmação **não bloqueia o uso do sistema** — você entra normalmente mesmo
sem confirmar, e a recuperação de senha também funciona sem ela (o link é enviado
ao e-mail cadastrado). Confirmar apenas valida o endereço e remove a faixa de
aviso. Enquanto não confirmar, o painel mostra uma faixa discreta com o botão
**Reenviar e-mail**.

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

> Contas com perfil **Professor** também podem criar empresas próprias. O modo somente
> leitura vale apenas para as empresas compartilhadas por outros proprietários.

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

No topo da tela ficam o nome da empresa ativa (com o CNPJ, quando informado), o botão
**Exportar balancete** — que sempre baixa o Balancete em PDF — e o botão **Sair**. Quando o
usuário é professor em uma empresa compartilhada, aparece o aviso **Modo leitura**.

Logo abaixo do topo podem aparecer duas faixas de aviso:

- **Abertura pendente** — a empresa atual ainda precisa do período contábil e do capital
  social; o atalho **Concluir abertura** leva a **Minhas Empresas**;
- **Confirme seu e-mail** — lembrete com o botão **Reenviar e-mail**; a faixa pode ser
  fechada.

No rodapé do menu lateral, visitantes veem o botão **Salvar meus dados**, que transforma a
sessão em conta permanente.

---

## 4. Usando cada módulo

### 4.1 Painel

É a visão geral da empresa ativa. Seis cartões resumem a situação:

- **Ativo Total**;
- **Patrimônio Líquido**;
- **Receita (exercício)**;
- **Resultado do Exercício** (destacado em verde quando positivo e em vermelho quando
  negativo);
- **Estoque**;
- **Despesas totais**.

Abaixo dos cartões:

- gráfico de **Receitas × Despesas por mês**;
- gráfico de **Resultado mensal**;
- gráfico de **Composição do Balanço** (distribuição dos grupos patrimoniais);
- lista dos **últimos lançamentos** do Livro Diário, com data, origem e número de contas;
- atalhos para todos os módulos da disciplina.

Use o Painel para conferir rapidamente se os números estão coerentes antes de fechar o
período.

### 4.2 Minhas Empresas

Lista todas as empresas às quais você tem acesso. Em cada cartão você vê:

- nome, segmento e status (**Abertura pendente** ou **Ativa**);
- data de abertura e capital social;
- **Meu papel** na empresa (Aluno, Professor ou Administrador).

Ações disponíveis:

- **Selecionar** — passa a trabalhar com aquela empresa; a empresa ativa aparece como
  **Selecionada**;
- **Concluir abertura** — aparece apenas para empresas com abertura pendente e para quem
  pode editá-las;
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

Na tela, os lançamentos aparecem do **mais recente para o mais antigo**, pela ordem de
registro (número). Assim, um lançamento recém-criado fica no topo mesmo quando a data
informada é retroativa. Nas exportações, o Diário sai em ordem cronológica crescente.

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
A tela tem duas abas — **Produtos** e **Movimentações** — e três cartões de resumo:

- **Valor total do estoque**;
- **Produtos ativos**;
- **Abaixo do mínimo** (quantidade de produtos com saldo igual ou inferior ao estoque
  mínimo).

Se algum produto ainda não tiver saldo, aparece uma faixa de alerta com o botão
**Registrar entrada**, que abre uma movimentação de entrada já com o produto escolhido.

**Cadastrar um produto:**

1. Clique em **Novo produto**.
2. Informe código, nome, categoria, unidade, estoque mínimo e preço de venda.
3. Em **Saldo inicial (opcional)**, informe a **quantidade inicial** e o **custo unitário
   inicial** (deixe a quantidade em 0 para cadastrar sem saldo). O saldo inicial entra como
   uma movimentação de ajuste, com contrapartida na conta **AJUSTE_ESTOQUE**.
4. Escolha a **conta de estoque** (obrigatória). As contas de **receita** e **CMV** são
   opcionais e, se ficarem em branco, usam o padrão do sistema.
5. Salve. Com saldo inicial, o produto já nasce com custo médio e valor de estoque.

Na tabela de produtos aparecem código, nome, unidade, quantidade, custo médio, preço de
venda, valor do estoque e conta contábil. Produtos abaixo do mínimo ficam destacados.

**Registrar uma movimentação:**

1. Clique em **Nova movimentação**.
2. Escolha o **tipo**: Compra, Venda, Entrada por ajuste, Saída por ajuste, Devolução de
   venda ou Devolução de compra.
3. Selecione o **produto**, a **data** e a **quantidade** (aceita casas decimais).
4. Informe o **valor unitário**: de venda nas vendas e devoluções de venda; de custo nas
   compras e entradas. Na **Saída por ajuste** o valor não é pedido — o sistema usa o custo
   médio atual.
5. Escolha a **forma de pagamento** (Dinheiro/Caixa, Banco ou A prazo).
6. Preencha **documento** e, se quiser, o **cliente** (vendas) ou **fornecedor** (compras)
   e uma descrição.
7. Clique em **Registrar e contabilizar**. O sistema gera os lançamentos contábeis e
   atualiza o custo médio.

> Os campos de cliente e fornecedor recebem o **identificador** do cadastro em
> **Clientes e Fornecedores**, não o nome.

**Estorno:** na aba **Movimentações**, use o ícone de estorno da linha e informe o motivo.
A movimentação original fica marcada como estornada e o sistema lança a contrapartida.

**Exportação:** **Excel** e **PDF**.

### 4.9 Ativos

Gerencia o imobilizado da empresa. Quatro cartões resumem o conjunto: **Ativos** (quantidade),
**Custo de aquisição**, **Depreciação acumulada** e **Valor líquido contábil**.

A tabela mostra código, ativo (com a localização, quando informada), categoria, data de
aquisição, custo, depreciação acumulada, valor líquido, depreciação mensal e situação
(**Ativo**, **Transferido** ou **Baixado**).

**Adquirir um ativo:**

1. Clique em **Novo ativo**. O código é sugerido automaticamente, mas pode ser alterado.
2. Informe nome, **categoria** (Móveis e Utensílios, Máquinas e Equipamentos, Veículos,
   Equipamentos de Informática, Imóveis ou Outros Bens), data de aquisição, **quantidade**
   (de 1 a 99) e **valor unitário**.
3. Defina a **vida útil em meses** e o **valor residual por unidade**.
4. Escolha a **forma de aquisição**: À vista, A prazo (fornecedores), Financiamento ou
   Integralização de capital. Em **À vista**, escolha também o pagamento (Dinheiro/Caixa ou
   Banco).
5. Preencha localização, fornecedor e descrição, se quiser.
6. Clique em **Registrar aquisição**.

Quando a quantidade é maior que 1, o sistema cria um ativo para cada unidade — por exemplo,
`ATV-004-1` a `ATV-004-3` — e faz **um único lançamento contábil** pelo valor total
(quantidade × valor unitário). O formulário mostra o valor total da aquisição antes de
salvar.

**Depreciar o mês:** use o botão **Depreciar mês** nesta página ou abra a página
**Depreciação**. Nos dois casos, escolha ano e mês, confira a prévia e clique em
**Contabilizar depreciação**.

**Dar baixa:** use o ícone de baixa na linha do ativo. Informe a data da baixa, o valor
recebido (0 para doação ou perda total), a forma de recebimento e, se quiser, uma descrição.
O sistema elimina a depreciação acumulada e contabiliza o ganho ou a perda.

A página **Depreciação** está sempre acessível pelo botão **Depreciação** no topo.

**Exportação:** **Excel** e **PDF**.

### 4.10 Depreciação

A página mostra quatro cartões (**Ativos cadastrados**, **Custo de aquisição**,
**Depreciação acumulada** e **Valor líquido contábil**) e dois blocos.

**Fechamento do mês:**

1. Escolha o **Ano** e o **Mês**.
2. Confira a prévia: valor do mês e saldo a depreciar de cada ativo, com a situação
   **Elegível**, **Já contabilizado** ou **Fora da janela**.
3. Confira o **Total do mês** e clique em **Contabilizar depreciação**.
4. O sistema lança débito em **Despesa de Depreciação** e crédito em **Depreciação
   Acumulada** para todos os ativos elegíveis de uma só vez.

**Depreciação acumulada por ativo:** mostra, para cada bem, custo, parcela mensal,
depreciação acumulada, valor líquido e situação. Use o botão **Gerenciar ativos** para voltar
à página de Ativos.

A depreciação usa o método **linear**. Cada mês só pode ser contabilizado uma vez por ativo.
A interface atual não oferece estorno de depreciação; para corrigir um valor, use um
lançamento manual de ajuste no **Livro Diário**.

**Exportação:** **Excel** e **PDF**.

### 4.11 Plano de Contas

Mostra a estrutura de contas da empresa em árvore, com código, nome, classificação,
natureza e tipo (sintética ou analítica).

- Contas marcadas como **sistema** alimentam a escrituração automática; evite excluí-las.
- Use **Nova conta** para incluir uma conta solta ou o ícone **+** ao lado de uma conta para
  criar uma **conta filha**.
- Contas podem ser excluídas enquanto não estiverem em uso — o ícone de exclusão só aparece
  quando a exclusão é permitida.
- A versão atual **não oferece edição** de contas pela interface. Para renomear, é preciso
  excluir e recriar a conta (só é possível quando ela ainda não está em uso).
- Exporte o plano em **Excel** ou **PDF**.

### 4.12 Clientes e Fornecedores

Cadastro usado nas movimentações de estoque (compras e vendas).

1. Escolha a aba **Clientes** ou **Fornecedores**.
2. Clique em **Novo cadastro**.
3. Escolha o **tipo** (Cliente ou Fornecedor) e informe nome, CNPJ/CPF, telefone, e-mail e
   endereço.
4. Salve.

A tabela mostra nome, documento, contato e endereço. Cadastros podem ser excluídos pelo
ícone de lixeira; a versão atual não oferece edição.

### 4.13 Importar Planilha

Cria a empresa já ativa e conclui a abertura a partir de um arquivo `.xlsx` ou `.csv`. O
período contábil é criado automaticamente no ano da data de abertura.

1. Informe os dados da empresa: nome, segmento, data de abertura e capital inicial.
2. Escolha a planilha com as colunas **Tipo · Conta · Descrição · Valor**.
3. Use o link **Baixar planilha modelo** para ver o formato correto.
4. Clique em **Importar e concluir abertura**.

Tipos aceitos: **BEM**, **DIREITO** e **OBRIGACAO**. A conta deve ser o código do plano de
contas (ex.: `1.1.1.01`).

### 4.14 Configurações

Reúne três abas:

- **Dados da empresa** — razão social, nome fantasia, CNPJ, segmento, cidade e UF; clique em
  **Salvar** para gravar as alterações;
- **Períodos** — lista os períodos contábeis (nome, início, fim, situação e quantidade de
  lançamentos) e permite criar um **Novo período**; o encerramento acontece na **DRE**;
- **Membros** — o proprietário pode usar **Convidar** e informar o e-mail de outra pessoa.
  A pessoa convidada precisa **já ter uma conta** com perfil **Professor** (ou
  Administrador); contas de aluno não podem receber acesso de consulta. Membros podem ser
  removidos.

Períodos não podem se sobrepor. As datas são definidas na criação e a interface atual não
oferece edição nem exclusão de períodos; períodos encerrados também não são reabertos pela
interface. Planeje o período antes de criá-lo.

---

## 5. Perfis e permissões

| Perfil | O que pode fazer |
| --- | --- |
| **Aluno** | Cria e gerencia as próprias empresas, lança, exporta e encerra períodos. |
| **Professor** | Criado com código de convite. Pode criar e administrar as próprias empresas como um aluno; nas empresas compartilhadas com ele, acessa em **modo leitura**: consulta e exporta, mas não altera. |
| **Administrador** | Perfil interno de suporte, vinculado a todas as empresas; não há cadastro por esse perfil na tela de registro. |

O convite de membros é feito em **Configurações → Membros**, pelo proprietário da empresa, e
só aceita contas de **Professor** ou **Administrador**.

---

## 6. Regras importantes

- **Partidas dobradas:** todo lançamento precisa ter débitos e créditos de mesmo valor.
- **Lançamentos não são excluídos:** use **estorno** com motivo.
- **Períodos não se sobrepõem:** cada data pertence a um único período.
- **As datas do período são definidas na criação** e não podem ser alteradas pela interface;
  para corrigir um lançamento, use estorno.
- **Período encerrado não é reaberto pela interface.**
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
No **Livro Diário**, use o botão de **estorno** na linha do lançamento e informe o motivo.
Depois, faça o lançamento correto.

**Posso mudar as datas do período?**
A interface atual não oferece edição de período: as datas são definidas na criação. Se você
criou um período errado, ainda não há como corrigi-lo pela tela — planeje nome, início e fim
antes de confirmar.

**Como fecho o exercício?**
Na **DRE**, com o período revisado, clique em **Encerrar**. Só é possível encerrar o período
que está **Aberto**, e a interface não oferece reabertura.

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
Não. O login e a recuperação de senha funcionam sem a confirmação. Confirmar o endereço
valida que ele existe e remove a faixa de aviso do painel.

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

