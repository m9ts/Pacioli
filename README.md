# Pacioli — Manual do Usuário

O **Pacioli** é um simulador educacional de contabilidade empresarial. Ele permite criar
empresas fictícias, registrar operações por **partidas dobradas** e acompanhar os
relatórios contábeis — Livro Diário, Livro Razão, Balancete, Balanço Patrimonial e DRE —
além de controlar **estoque**, **ativos** e **depreciação**, tudo com contabilização
automática.

**Site:** <https://pacioli-web.pacioli-app.workers.dev>

---

## Índice

> **Leia primeiro:** [Conceitos essenciais](#conceitos-essenciais) — o mínimo de contabilidade para usar o simulador com segurança.

1. [Como entrar no site](#1-como-entrar-no-site)
2. [Criar e abrir uma empresa](#2-criar-e-abrir-uma-empresa)
3. [Conhecendo a tela](#3-conhecendo-a-tela)
4. [Usando cada módulo](#4-usando-cada-módulo)
5. [Perfis e permissões](#5-perfis-e-permissões)
6. [Regras importantes](#6-regras-importantes)
7. [Roteiro sugerido para a disciplina](#7-roteiro-sugerido-para-a-disciplina)
8. [Perguntas frequentes](#8-perguntas-frequentes)
9. [Para desenvolvedores](#9-para-desenvolvedores)

**Apêndices**

- [Exemplo guiado completo](#apêndice-a-exemplo-guiado-completo)
- [Glossário](#apêndice-b-glossário)

---

## Conceitos essenciais

Esta seção resume o mínimo de contabilidade necessário para usar o simulador. Se você já
cursou Contabilidade Geral, use-a como revisão rápida.

### Partidas dobradas

Todo lançamento contábil tem **dois lados**: um **débito** e um **crédito**, sempre de
mesmo valor. É por isso que o botão **Registrar lançamento** só libera quando os totais de
débito e crédito são iguais. A soma de todos os débitos de um período é sempre igual à soma
de todos os créditos — é isso que o Balancete verifica.

### Débito não é dívida

Na linguagem comum, “débito” lembra dívida. Na contabilidade, é apenas o nome de um dos
lados do lançamento. Uma forma simples de lembrar:

> **Debita quem recebe o recurso; credita quem entrega o recurso.**
> Numa compra à vista, o Estoque recebe a mercadoria (débito) e o Caixa entrega o dinheiro
> (crédito).

A natureza de cada conta indica em que lado ela **aumenta**:

| Conta | Aumenta com | Diminui com | Natureza |
| --- | --- | --- | --- |
| Ativo (bens e direitos) | Débito | Crédito | Devedora |
| Passivo (obrigações) | Crédito | Débito | Credora |
| Patrimônio Líquido | Crédito | Débito | Credora |
| Receita | Crédito | Débito | Credora |
| Despesa e custo | Débito | Crédito | Devedora |

### A equação do Balanço

O Balanço Patrimonial parte de uma igualdade:

> **Ativo = Passivo + Patrimônio Líquido**

- **Ativo** — onde os recursos estão aplicados: caixa, estoque, clientes, máquinas;
- **Passivo** — de onde vieram os recursos de terceiros: fornecedores, empréstimos;
- **Patrimônio Líquido (PL)** — os recursos próprios: capital dos sócios e resultados
  acumulados.

Se a igualdade não fecha, há algum lançamento ou classificação incorreta.

### Regime de competência

Receitas e despesas pertencem ao período em que o fato aconteceu, **não** ao período do
pagamento ou recebimento. Uma venda a prazo em dezembro é receita de dezembro, mesmo que o
cliente pague em janeiro. No simulador, vale a **data do lançamento**.

### O caminho dos relatórios

| Relatório | Para que serve |
| --- | --- |
| **Livro Diário** | Registra o que aconteceu, em ordem cronológica. |
| **Livro Razão** | Mostra a movimentação e o saldo de uma conta. |
| **Balancete** | Confere se débitos e créditos estão equilibrados. |
| **Balanço Patrimonial** | Mostra a posição do patrimônio em uma data. |
| **DRE** | Mostra se a empresa deu lucro ou prejuízo no período. |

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

Cada tipo afeta um grupo diferente do Balanço:

| Tipo | O que representa | Exemplos | Grupo |
| --- | --- | --- | --- |
| **Bem** | Algo que a empresa possui | dinheiro, estoque, máquinas | Ativo |
| **Direito** | Algo que a empresa tem a receber | duplicatas a receber | Ativo |
| **Obrigação** | Algo que a empresa deve | fornecedores a pagar, empréstimos | Passivo |

Bens e direitos aumentam o Ativo; obrigações aumentam o Passivo. O patrimônio inicial
líquido é a diferença entre o que entra e o que sai.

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

**Como escolher débito e crédito**

Use a natureza da conta (veja [Conceitos essenciais](#conceitos-essenciais)) e a regra
“debita quem recebe, credita quem entrega”. Alguns lançamentos comuns:

| Operação | Débito | Crédito |
| --- | --- | --- |
| Integralização de capital | Caixa | Capital Social |
| Compra de mercadoria à vista | Estoque | Caixa |
| Compra de mercadoria a prazo | Estoque | Fornecedores |
| Venda à vista | Caixa | Receita de Vendas |
| Baixa do estoque vendido (CMV) | CMV | Estoque |
| Venda a prazo | Clientes | Receita de Vendas |
| Pagamento de fornecedor | Fornecedores | Caixa |
| Recebimento de cliente | Caixa | Clientes |
| Despesa paga à vista | Despesa (ex.: Aluguéis) | Caixa |

> Nas vendas há **duas partidas**: uma pela receita e outra pelo custo da mercadoria
> vendida (CMV). No módulo **Estoque**, o sistema cria as duas automaticamente. No
> lançamento manual do Diário, registre as duas.

Para a **depreciação**, o raciocínio é o mesmo: débito em **Despesa de Depreciação** e
crédito em **Depreciação Acumulada**.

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

**Como ler:** o Balancete lista as contas **analíticas** (as que recebem lançamento) e
mostra, para cada uma, o saldo anterior, o movimento do período e o saldo final, nos lados
devedor (D) e credor (C). **Equilibrado** significa que a soma dos débitos é igual à soma
dos créditos. Se aparecer **Divergência**, revise os lançamentos e estornos do período
antes de usar os números.

### 4.6 Balanço Patrimonial

Mostra a posição da empresa em uma data:

- **Ativo** — circulante e não circulante;
- **Passivo** — circulante e não circulante;
- **Patrimônio Líquido**.

1. Escolha a **Data-base**.
2. Confira o indicador de equilíbrio entre Ativo e Passivo + Patrimônio Líquido.
3. Exporte em **Excel** ou **PDF**.

**Como ler:** o Ativo mostra onde os recursos estão aplicados; o Passivo, o que a empresa
deve a terceiros; o Patrimônio Líquido, o que pertence aos sócios. **Circulante** reúne os
itens de curto prazo (até 12 meses); **não circulante**, os de longo prazo.

Três leituras úteis:

- **Liquidez corrente** = Ativo circulante ÷ Passivo circulante. Acima de 1 indica que a
  empresa tem recursos de curto prazo para honrar as dívidas de curto prazo.
- **Endividamento** = Passivo ÷ Ativo total. Mostra quanto do patrimônio é financiado por
  terceiros.
- **Composição do PL** = capital dos sócios + resultados acumulados.

O Balanço sempre deve fechar: **Ativo = Passivo + PL**. O próprio relatório indica se está
equilibrado.

### 4.7 DRE — Demonstração do Resultado do Exercício

Mostra receitas, custos e despesas até o resultado do exercício.

1. Informe o período em **De** e **Até**.
2. Se quiser, marque **Comparar com período anterior**.
3. Analise a estrutura do resultado e a composição por conta.
4. Exporte em **Excel** ou **PDF**.

**Como ler:** a DRE segue uma ordem:

> Receita bruta − deduções = **receita líquida** − CMV = **lucro bruto** − despesas =
> **resultado do exercício**.

Duas medidas ajudam na análise:

- **Margem bruta** = Lucro bruto ÷ Receita líquida;
- **Margem líquida** = Resultado do exercício ÷ Receita líquida.

Resultado positivo aumenta o Patrimônio Líquido; negativo reduz.

**Checklist antes de encerrar:**

1. Todos os fatos do período estão lançados no **Livro Diário**.
2. O **Estoque** está coerente (sem saldo negativo e com custo médio correto).
3. A **depreciação do mês** foi contabilizada.
4. O **Balancete** está equilibrado, sem divergência.
5. O **Balanço** fecha (Ativo = Passivo + PL).
6. A **DRE** foi revisada (receitas, CMV e despesas).
7. As exportações em PDF/Excel foram feitas e guardadas.
8. Só então clique em **Encerrar**.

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

Mostra a estrutura de contas da empresa em árvore, com código, nome, classificação e
natureza.

- Contas marcadas como **sistema** alimentam a escrituração automática; evite excluí-las.
- Use **Nova conta** para incluir uma conta de lançamento ou o ícone **+** ao lado de uma
  conta de grupo para criar uma **subconta**.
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

### Erros comuns e como corrigir

| Sintoma | Causa provável | O que fazer |
| --- | --- | --- |
| **Divergência** no Balancete | Lançamento com débito ≠ crédito ou importação incompleta | Revise os lançamentos e estornos do período |
| Balanço não fecha | Conta classificada no grupo errado ou abertura incompleta | Confira o Plano de Contas e os lançamentos de abertura |
| Resultado inesperado na DRE | Receita e despesa trocadas, ou CMV não lançado | Confira a natureza das contas no Razão e na DRE |
| Estoque negativo | Saída sem entrada correspondente | Registre a entrada que faltou ou corrija a movimentação |
| Depreciação do mês não aparece | Mês já contabilizado, ativo baixado ou fora da janela | Confira a prévia na página **Depreciação** |
| Lançamento na conta errada | Escolha incorreta no momento do registro | Faça o **estorno** e registre novamente |
| Período encerrado por engano | Encerramento antes da revisão | A interface não reabre o período; planeje antes de encerrar |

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

> O [Exemplo guiado completo](#apêndice-a-exemplo-guiado-completo) mostra esse roteiro do
> início ao fim, com números.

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

---

## Apêndice A — Exemplo guiado completo

A empresa fictícia **Empresa Exemplo Ltda.** (Comércio) abre o exercício de 2026 com
capital de **R$ 50.000,00** e realiza as operações abaixo. Os valores estão em reais.

| # | Operação | Débito | Crédito | Valor |
| --- | --- | --- | --- | ---: |
| 1 | Integralização do capital | Caixa | Capital Social | 50.000,00 |
| 2 | Compra de 100 un. a R$ 200, à vista | Estoque | Caixa | 20.000,00 |
| 3 | Compra de 50 un. a R$ 200, a prazo | Estoque | Fornecedores | 10.000,00 |
| 4a | Venda de 80 un. a R$ 350, à vista | Caixa | Receita de Vendas | 28.000,00 |
| 4b | CMV da venda (80 × R$ 200) | CMV | Estoque | 16.000,00 |
| 5a | Venda de 40 un. a R$ 350, a prazo | Clientes | Receita de Vendas | 14.000,00 |
| 5b | CMV da venda (40 × R$ 200) | CMV | Estoque | 8.000,00 |
| 6 | Compra de móveis à vista | Móveis e Utensílios | Caixa | 6.000,00 |
| 7 | Pagamento parcial de fornecedor | Fornecedores | Caixa | 6.000,00 |
| 8 | Recebimento parcial de cliente | Caixa | Clientes | 9.000,00 |
| 9 | Despesas administrativas à vista | Despesas Administrativas | Caixa | 3.000,00 |
| 10 | Depreciação do mês (6.000 ÷ 60) | Despesa de Depreciação | Depreciação Acumulada | 100,00 |

> As operações 2 a 5 podem ser feitas pelo módulo **Estoque**, que gera os lançamentos
> automaticamente. As demais são lançamentos manuais no **Livro Diário**.

**Saldos antes do encerramento**

| Conta | Saldo | Lado |
| --- | ---: | --- |
| Caixa | 52.000,00 | D |
| Estoque | 6.000,00 | D |
| Clientes | 5.000,00 | D |
| Móveis e Utensílios | 6.000,00 | D |
| Depreciação Acumulada | 100,00 | C |
| Fornecedores | 4.000,00 | C |
| Capital Social | 50.000,00 | C |
| Receita de Vendas | 42.000,00 | C |
| CMV | 24.000,00 | D |
| Despesas Administrativas | 3.000,00 | D |
| Despesa de Depreciação | 100,00 | D |

Conferência: débitos = 96.100,00; créditos = 96.100,00. O Balancete está equilibrado.

**DRE do exercício**

| Linha | Valor |
| --- | ---: |
| Receita bruta de vendas | 42.000,00 |
| (−) CMV | (24.000,00) |
| **= Lucro bruto** | **18.000,00** |
| (−) Despesas administrativas | (3.000,00) |
| (−) Despesa de depreciação | (100,00) |
| **= Resultado do exercício** | **14.900,00** |

Margem bruta = 18.000 ÷ 42.000 = **42,9%**. Margem líquida = 14.900 ÷ 42.000 = **35,5%**.

Esta DRE é a do período **antes do encerramento**. Depois do encerramento, as contas de
resultado ficam zeradas e o lucro passa a aparecer no Patrimônio Líquido.

**Encerramento**

O lançamento de encerramento zera as contas de resultado e leva o lucro para o PL:

- **Débito** em Receita de Vendas: 42.000,00;
- **Crédito** em CMV: 24.000,00;
- **Crédito** em Despesas Administrativas: 3.000,00;
- **Crédito** em Despesa de Depreciação: 100,00;
- **Crédito** em Lucro do Exercício (PL): 14.900,00.

<div style="page-break-before: always"></div>

**Balanço Patrimonial após o encerramento**

| Grupo | Conta | Valor |
| --- | --- | ---: |
| Ativo circulante | Caixa | 52.000,00 |
| | Clientes | 5.000,00 |
| | Estoque | 6.000,00 |
| Ativo não circulante | Móveis e Utensílios | 6.000,00 |
| | (−) Depreciação Acumulada | (100,00) |
| **Total do Ativo** | | **68.900,00** |
| Passivo circulante | Fornecedores | 4.000,00 |
| Patrimônio Líquido | Capital Social | 50.000,00 |
| | Lucro do Exercício | 14.900,00 |
| **Total do Passivo + PL** | | **68.900,00** |

Leitura rápida: liquidez corrente = 63.000 ÷ 4.000 = **15,75**; endividamento =
4.000 ÷ 68.900 = **5,8%**. A empresa é pouco endividada e tem folga de caixa no curto prazo.

---

## Apêndice B — Glossário

| Termo | Significado |
| --- | --- |
| **Ativo** | Bens e direitos da empresa (caixa, estoque, clientes, imóveis). |
| **Passivo** | Obrigações com terceiros (fornecedores, empréstimos, impostos a pagar). |
| **Patrimônio Líquido (PL)** | Recursos próprios: capital dos sócios e resultados acumulados. |
| **Débito** | Um dos lados do lançamento; aumenta o Ativo e as despesas. Não é sinônimo de dívida. |
| **Crédito** | O outro lado do lançamento; aumenta o Passivo, o PL e as receitas. |
| **Partida dobrada** | Método em que todo lançamento tem débito e crédito de igual valor. |
| **Lançamento** | Registro de uma operação no Livro Diário. |
| **Conta analítica** | Conta que recebe lançamentos; aparece no Balancete. |
| **Conta sintética** | Conta de grupo, que soma as analíticas; não recebe lançamento. |
| **Balancete** | Relatório que confere débitos, créditos e saldos das contas. |
| **Balanço Patrimonial** | Demonstração da posição do Ativo, Passivo e PL em uma data. |
| **DRE** | Demonstração do Resultado do Exercício: receitas, custos, despesas e resultado. |
| **Receita** | Entrada de recursos pelas vendas ou serviços prestados. |
| **Despesa** | Gasto que reduz o resultado (aluguel, salários, energia). |
| **Custo** | Gasto ligado diretamente à produção ou à mercadoria vendida. |
| **CMV** | Custo das Mercadorias Vendidas. |
| **Lucro bruto** | Receita líquida menos o CMV. |
| **Margem** | Relação percentual entre lucro e receita. |
| **Regime de competência** | Receitas e despesas no período do fato, não do pagamento. |
| **Estorno** | Lançamento inverso que anula outro, mantendo o histórico. |
| **Depreciação** | Perda de valor de um bem pelo uso, tempo ou obsolescência. |
| **Depreciação acumulada** | Soma das depreciações já lançadas de um ativo. |
| **Valor residual** | Valor estimado do bem ao fim da vida útil. |
| **Vida útil** | Tempo estimado de uso do bem, em meses ou anos. |
| **Ativo imobilizado** | Bens duráveis usados na operação (máquinas, móveis, veículos). |
| **Capital social** | Valor aportado pelos sócios na abertura da empresa. |
| **Período contábil** | Intervalo de datas ao qual os lançamentos pertencem. |
| **Encerramento** | Fechamento do período, com a transferência do resultado para o PL. |
| **Liquidez corrente** | Ativo circulante ÷ Passivo circulante. |
| **Endividamento** | Passivo ÷ Ativo total. |

