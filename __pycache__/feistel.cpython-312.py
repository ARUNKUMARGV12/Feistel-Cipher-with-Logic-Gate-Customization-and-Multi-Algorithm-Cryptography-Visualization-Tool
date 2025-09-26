def xor_strings(s1, s2):
    """XOR two strings character by character."""
    return ''.join(chr(ord(a) ^ ord(b)) for a, b in zip(s1, s2))

def round_function(data, key):
    """A simple round function using XOR."""
    return xor_strings(data, key)

def feistel_encrypt(plaintext, key, rounds=4):
    """Encrypt plaintext using a Feistel cipher."""
    # Ensure even length
    if len(plaintext) % 2 != 0:
        plaintext += ' '

    n = len(plaintext)
    left = plaintext[:n//2]
    right = plaintext[n//2:]

    for i in range(rounds):
        temp = right
        # Apply round function and XOR with left
        right = xor_strings(left, round_function(right, key))
        left = temp

    return left + right

def feistel_decrypt(ciphertext, key, rounds=4):
    """Decrypt ciphertext using a Feistel cipher."""
    n = len(ciphertext)
    left = ciphertext[:n//2]
    right = ciphertext[n//2:]

    for i in range(rounds):
        temp = left
        # Apply round function and XOR with right
        left = xor_strings(right, round_function(left, key))
        right = temp

    return left + right

# Example usage
if __name__ == "__main__":
    plaintext = "Hello123"
    key = "mySecr3t"  # key length should match half of plaintext

    # Pad key to match half of plaintext length if needed
    if len(key) < len(plaintext) // 2:
        key = (key * ((len(plaintext) // 2) // len(key) + 1))[:len(plaintext) // 2]

    print("Original Plaintext:", plaintext)

    encrypted_text = feistel_encrypt(plaintext, key, rounds=4)
    print("Encrypted Text    :", encrypted_text)

    decrypted_text = feistel_decrypt(encrypted_text, key, rounds=4)
    print("Decrypted Text    :", decrypted_text)
