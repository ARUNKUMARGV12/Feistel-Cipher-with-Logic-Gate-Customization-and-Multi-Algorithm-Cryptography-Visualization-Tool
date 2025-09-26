from Crypto.Cipher import AES
import base64

def aes_encrypt(plaintext, key):
    """Encrypt plaintext using AES."""
    cipher = AES.new(key.encode('utf-8'), AES.MODE_ECB)
    padded_plaintext = plaintext + (16 - len(plaintext) % 16) * ' '
    ciphertext = cipher.encrypt(padded_plaintext.encode('utf-8'))
    return base64.b64encode(ciphertext).decode('utf-8')

def aes_decrypt(ciphertext, key):
    """Decrypt ciphertext using AES."""
    cipher = AES.new(key.encode('utf-8'), AES.MODE_ECB)
    decoded_ciphertext = base64.b64decode(ciphertext)
    plaintext = cipher.decrypt(decoded_ciphertext).decode('utf-8')
    return plaintext.strip()

def caesar_encrypt(plaintext, shift):
    steps = []
    result = ''
    for idx, char in enumerate(plaintext):
        if char.isalpha():
            shift_base = 65 if char.isupper() else 97
            shifted = chr((ord(char) - shift_base + shift) % 26 + shift_base)
            steps.append({
                'index': idx,
                'original': char,
                'shifted': shifted,
                'shift': shift
            })
            result += shifted
        else:
            steps.append({'index': idx, 'original': char, 'shifted': char, 'shift': 0})
            result += char
    return result, steps

def caesar_decrypt(ciphertext, shift):
    return caesar_encrypt(ciphertext, -shift)

def vigenere_encrypt(plaintext, key):
    steps = []
    encrypted = ''
    key = key.lower()
    key_index = 0
    for idx, char in enumerate(plaintext):
        if char.isalpha():
            shift_base = 65 if char.isupper() else 97
            k = key[key_index % len(key)]
            shift = ord(k) - 97
            enc_char = chr((ord(char) - shift_base + shift) % 26 + shift_base)
            steps.append({
                'index': idx,
                'plain': char,
                'key': k,
                'shift': shift,
                'result': enc_char
            })
            encrypted += enc_char
            key_index += 1
        else:
            steps.append({'index': idx, 'plain': char, 'key': '', 'shift': 0, 'result': char})
            encrypted += char
    return encrypted, steps

def vigenere_decrypt(ciphertext, key):
    steps = []
    decrypted = ''
    key = key.lower()
    key_index = 0
    for idx, char in enumerate(ciphertext):
        if char.isalpha():
            shift_base = 65 if char.isupper() else 97
            k = key[key_index % len(key)]
            shift = ord(k) - 97
            dec_char = chr((ord(char) - shift_base - shift) % 26 + shift_base)
            steps.append({
                'index': idx,
                'cipher': char,
                'key': k,
                'shift': shift,
                'result': dec_char
            })
            decrypted += dec_char
            key_index += 1
        else:
            steps.append({'index': idx, 'cipher': char, 'key': '', 'shift': 0, 'result': char})
            decrypted += char
    return decrypted, steps

def rc4_encrypt(plaintext, key):
    """Encrypt plaintext using RC4."""
    S = list(range(256))
    j = 0
    for i in range(256):
        j = (j + S[i] + ord(key[i % len(key)])) % 256
        S[i], S[j] = S[j], S[i]

    i = j = 0
    result = []
    for char in plaintext:
        i = (i + 1) % 256
        j = (j + S[i]) % 256
        S[i], S[j] = S[j], S[i]
        result.append(chr(ord(char) ^ S[(S[i] + S[j]) % 256]))

    return ''.join(result)

def rc4_decrypt(ciphertext, key):
    """Decrypt ciphertext using RC4 (same as encryption)."""
    return rc4_encrypt(ciphertext, key)
