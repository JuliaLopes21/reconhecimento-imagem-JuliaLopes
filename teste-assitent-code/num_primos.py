def verificar_primo(n):
    """Verifica se um número inteiro é primo.

    Args:
        n (int): Número inteiro a ser verificado.

    Returns:
        bool: True se o número for primo, False caso contrário.

    Examples:
        >>> verificar_primo(7)
        True
        >>> verificar_primo(8)
        False
    """
    if n < 2:
        # Números menores que 2 não são considerados primos.
        return False
    if n == 2:
        # 2 é o único primo par, então aceitamos imediatamente.
        return True
    if n % 2 == 0:
        # Elimina todos os pares maiores que 2 sem testes adicionais.
        return False
    
    for i in range(3, int(n ** 0.5) + 1, 2):
        # Testa apenas divisores ímpares até a raiz quadrada de n.
        # Se n tiver um divisor maior que a raiz, terá um menor também.
        if n % i == 0:
            # Encontrou um divisor não trivial, logo não é primo.
            return False
    
    return True


# Testes
numeros = [1, 2, 3, 4, 5, 17, 18, 19, 20, 23]

for num in numeros:
    resultado = "primo" if verificar_primo(num) else "não primo"
    print(f"{num} é {resultado}")