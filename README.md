# Reconhecimento de Imagem e Exemplos Python

Projeto contendo um protótipo de classificador de imagem em tempo real usando Teachable Machine, além de exemplos e análises de código Python.

## Visão Geral

Este repositório reúne:
- Um front-end em HTML para classificar imagens usando câmera e modelo do Teachable Machine.
- Exercícios e refatorações em Python com explicações sobre lógica, erros e melhorias de código.
- Estrutura de pastas para classes de cor usadas no projeto de imagem.

## Estrutura do Projeto

- `index.html`
  - Interface web para capturar imagem pela webcam e fazer inferência com modelo Teachable Machine.
  - Utiliza `TensorFlow.js` e `teachablemachine-image`.
- `debug.py`
  - Exemplo de programa Python para cálculo de compra com valores de itens, imposto e desconto.
  - Inclui entrada do usuário e formatação de saída.
- `refatoracao.py`
  - Módulo Python com função `calculate_statistics` para cálculo de total, média, máximo e mínimo.
  - Demonstra uso de `type hints`, tratamento de erros e docstring.
- `teste-assitent-code/`
  - Contém `num_primos.py`, que verifica se um número é primo.
  - Inclui explicação em `explicacao_num_primo.md`.
- `Cores/`
  - Pastas `Azul/`, `Verde/` e `Vermelho/` para organização de recursos relacionados a cores ou classes de imagem.
- `explicacao-debug.md`
  - Documento de análise de erros do código de desconto.
- `explicacao-refatoracao.md`
  - Documento de explicação sobre a refatoração de código de estatísticas.

## Como Executar

### Aplicação de Classificação de Imagens

1. Abra `index.html` em um navegador moderno.
2. Conceda permissão de acesso à webcam.
3. O modelo carregará automaticamente e exibirá a probabilidade de cada classe.

> Observação: O modelo utilizado no `index.html` está hospedado em `https://teachablemachine.withgoogle.com/models/HRTkZSHka/`.

### Scripts Python

#### `debug.py`

```bash
python debug.py
```

- O script solicita nome do cliente e valores de itens.
- Calcula subtotal, imposto de 10% e aplica desconto informando o cupom.

#### `refatoracao.py`

```bash
python refatoracao.py
```

- Executa a função de estatísticas básicas sobre uma lista de números.
- Mostra total, média, maior e menor valor.

#### `teste-assitent-code/num_primos.py`

```bash
python teste-assitent-code/num_primos.py
```

- Verifica se cada número em uma lista de teste é primo.
- Exibe resultado no terminal.

## Descrições dos Arquivos

- `index.html`: página web de demonstração de classificador de imagem com webcam.
- `debug.py`: exemplo didático de cálculo de pedido com desconto e imposto.
- `refatoracao.py`: código refatorado para cálculo de estatísticas, com boas práticas Python.
- `teste-assitent-code/num_primos.py`: verificação de números primos.
- `explicacao-debug.md`: análise de erros e correções do código de desconto.
- `explicacao-refatoracao.md`: explicação técnica da refatoração de código.
- `teste-assitent-code/explicacao_num_primo.md`: documentação sobre o código de números primos.
- `Cores/`: provavelmente usada para classes de cor ou amostras de imagens, com subpastas para `Azul`, `Verde` e `Vermelho`.

## Tecnologias e Ferramentas

- HTML, CSS e JavaScript
- TensorFlow.js
- Teachable Machine
- Python 3

## Sugestões de Melhorias

- Adicionar um `requirements.txt` para dependências Python, se houver bibliotecas externas.
- Documentar o conteúdo de `Cores/` para identificar imagens ou classes de exemplo.
- Incluir testes automatizados para os scripts Python.
- Adicionar README específico para a parte de reconhecimento de imagem detalhando o modelo e classes.

## Licença

Este projeto não possui uma licença explícita no repositório. Adicione um arquivo `LICENSE` se desejar definir os termos de uso.
