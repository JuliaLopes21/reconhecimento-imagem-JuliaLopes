"""Módulo para verificação de números primos."""

import math


def is_prime(number: int) -> bool:
    """Verifica se um número é primo.
    
    Args:
        number: Número inteiro a ser verificado.
        
    Returns:
        True se o número for primo, False caso contrário.
        
    Examples:
        >>> is_prime(2)
        True
        >>> is_prime(4)
        False
    """
    if number < 2:
        return False
    
    if number == 2:
        return True
    
    if number % 2 == 0:
        return False
    
    limit = math.isqrt(number)
    
    for divisor in range(3, limit + 1, 2):
        if number % divisor == 0:
            return False
    
    return True


def main() -> None:
    """Função principal para testar a verificação de primos."""
    test_numbers = [1, 2, 3, 4, 5, 17, 18, 19, 20, 23]
    
    for num in test_numbers:
        result = "primo" if is_prime(num) else "não primo"
        print(f"{num} é {result}")


if __name__ == "__main__":
    main()