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


def main() -> None:
    """Função principal para demonstrar o cálculo de estatísticas."""
    data = [23, 7, 45, 2, 67, 12, 89, 34, 56, 11]
    
    total, average, maximum, minimum = calculate_statistics(data)
    
    print(f"Total: {total}")
    print(f"Média: {average}")
    print(f"Maior: {maximum}")
    print(f"Menor: {minimum}")


if __name__ == "__main__":
    main()