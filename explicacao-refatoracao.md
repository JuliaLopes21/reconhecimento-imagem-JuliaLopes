# Explicação Técnica - Refatoração de Código de Estatísticas

## Visão Geral

Este código calcula estatísticas básicas (total, média, máximo, mínimo) de uma lista de números, aplicando princípios de **Clean Code**.

## Código Refatorado

```python
"""Módulo para cálculo de estatísticas básicas de uma lista de números."""


def calculate_statistics(numbers: list[float]) -> tuple[float, float, float, float]:
    """Calcula estatísticas básicas de uma lista de números.
    
    Args:
        numbers: Lista de números para análise.
        
    Returns:
        Tupla contendo (total, média, máximo, mínimo).
        
    Raises:
        ValueError: Se a lista estiver vazia.
    """
    if not numbers:
        raise ValueError("A lista não pode estar vazia")
    
    total = sum(numbers)
    average = total / len(numbers)
    maximum = max(numbers)
    minimum = min(numbers)
    
    return total, average, maximum, minimum
```

## Princípios Clean Code Aplicados

| Antes | Depois | Princípio |
|-------|--------|-----------|
| `c(l)` | `calculate_statistics(numbers)` | Nomes descritivos |
| `l` | `numbers` | Nomes significativos |
| `t, m, mx, mn` | `total, average, maximum, minimum` | Nomes por extenso |
| `range(len(l))` | Funções nativas `sum()`, `max()`, `min()` | Uso de funções built-in |
| Sem type hints | `list[float]`, `tuple[...]` | Type Hints |
| Sem docstring | Docstring completa | Documentação |
| Sem tratamento de erro | `raise ValueError` | Validação de entrada |
| Código solto | `if __name__ == "__main__"` | Módulo executável |

## Comparação de Legibilidade

### Antes (Difícil de ler)
```python
def c(l):
    t=0
    for i in range(len(l)):
        t=t+l[i]
    # ... código obscuro
```

### Depois (Claro e objetivo)
```python
def calculate_statistics(numbers: list[float]) -> tuple[float, float, float, float]:
    total = sum(numbers)
    average = total / len(numbers)
    maximum = max(numbers)
    minimum = min(numbers)
    return total, average, maximum, minimum
```

## Benefícios da Refatoração

1. **Legibilidade**: Código autoexplicativo
2. **Manutenibilidade**: Fácil de modificar e testar
3. **Type Safety**: Type Hints auxiliam IDEs e linting
4. **Robustez**: Tratamento de erros para lista vazia
5. **Reutilização**: Função pode ser importada por outros módulos

## Complexidade

| Operação | Complexidade |
|----------|--------------|
| `sum()` | O(n) |
| `max()` | O(n) |
| `min()` | O(n) |
| **Total** | O(n) - uma única passagem |

> **Nota**: O código original fazia 2 loops (um para soma, outro para max/min), agora usa funções nativas otimizadas do Python que são implementadas em C.