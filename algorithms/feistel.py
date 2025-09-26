def feistel_encrypt(plaintext, key, rounds=4):
    if len(plaintext) % 2 != 0:
        raise ValueError("Plaintext length must be even")
    half_len = len(plaintext) // 2
    if len(key) != half_len:
        raise ValueError("Key length must be half the length of the plaintext")

    left, right = plaintext[:half_len], plaintext[half_len:]

    for _ in range(rounds):
        new_left = right
        new_right = ''.join(str(int(l) ^ int(k)) for l, k in zip(left, key))
        left, right = new_left, new_right

    return left + right

def feistel_decrypt(ciphertext, key, rounds=4):
    if len(ciphertext) % 2 != 0:
        raise ValueError("Ciphertext length must be even")
    half_len = len(ciphertext) // 2
    if len(key) != half_len:
        raise ValueError("Key length must be half the length of the ciphertext")

    left, right = ciphertext[:half_len], ciphertext[half_len:]

    for _ in range(rounds):
        new_right = left
        new_left = ''.join(str(int(r) ^ int(k)) for r, k in zip(right, key))
        left, right = new_left, new_right

    return left + right
