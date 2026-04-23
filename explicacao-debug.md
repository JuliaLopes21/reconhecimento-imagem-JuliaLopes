# Análise de Erros - Código de Cupom de Desconto

## Erros Identificados

| Linha | Código com Erro | Erro | Explicação |
|-------|-----------------|------|------------|
| 6 | `float(input(Preço do item 1? ))` | **SyntaxError** | String sem aspas - o interpretador tenta variável `Preço` |
| 17 | `desconto_cupom = input(...)` | **TypeError** | `input()` retorna string, não int/float |
| 18 | `desconto = subtotal * (desconto_cupom / 100)` | **TypeError** | Não é possível dividir string por número |
| 33 | `print(" Item 2: R$ {total_item2:.2f}")` | **SyntaxError** | Faltando `f` antes das aspas - não é f-string |
| 40 | `if desconto_cupom > 0:` | **TypeError** | Comparando string com inteiro |
| 41 | `print(f" Desconto...")` | **IndentationError** | Falta indentação - linha deve estar dentro do `if` |

---

## Detalhamento dos Erros

### 1. String sem aspas (Linha 6)
```python
# ERRADO
item1 = float(input(Preço do item 1? ))

# CORRIGIDO
item1 = float(input("Preço do item 1? "))
```

### 2. input() retorna string (Linha 17)
```python
# ERRADO
desconto_cupom = input("Você tem cupom? ")

# CORRIGIDO
desconto_cupom = float(input("Você tem cupom? "))
```

### 3. F-string malformada (Linha 33)
```python
# ERRADO
print(" Item 2:        R$ {total_item2:.2f}")

# CORRIGIDO
print(f" Item 2:        R$ {total_item2:.2f}")
```

### 4. Indentação incorreta (Linha 41)
```python
# ERRADO
if desconto_cupom > 0: 
print(f" Desconto ({desconto_cupom:.0f}%): -R$ {desconto:.2f}")

# CORRIGIDO
if desconto_cupom > 0: 
    print(f" Desconto ({desconto_cupom:.0f}%): -R$ {desconto:.2f}")
```

---

## Resumo

| Tipo de Erro | Quantidade |
|--------------|------------|
| SyntaxError | 2 |
| TypeError | 3 |
| IndentationError | 1 |
| **Total** | **6 erros** |

## Correções Aplicadas

1. ✅ Adicionado aspas na string de prompt do item 1
2. ✅ Convertido `input()` de desconto para `float()`
3. ✅ Adicionado `f` na string do item 2
4. ✅ Corrigida indentação do print dentro do if
5. ✅ Adicionada validação para garantir que desconto_cupom é número