from algorithms.aes import aes_encrypt, aes_decrypt
from algorithms.caesar import caesar_encrypt, caesar_decrypt
from algorithms.vigenere import vigenere_encrypt, vigenere_decrypt
from algorithms.rsa import rsa_encrypt, rsa_decrypt
from feistel import feistel_encrypt, feistel_decrypt

print('Testing AES:')
try:
    key = 'abcdefghijklmnop'
    plaintext = 'HELLO WORLD'
    encrypted = aes_encrypt(plaintext, key)
    decrypted = aes_decrypt(encrypted, key)
    print('AES encryption:', encrypted)
    print('AES decryption:', decrypted)
    print('AES test passed:', decrypted == plaintext)
except Exception as e:
    print('AES test failed:', e)

print('\nTesting Caesar:')
try:
    plaintext = 'HELLO WORLD'
    shift = 3
    encrypted = caesar_encrypt(plaintext, shift)
    decrypted = caesar_decrypt(encrypted, shift)
    print('Caesar encryption:', encrypted)
    print('Caesar decryption:', decrypted)
    print('Caesar test passed:', decrypted == plaintext)
except Exception as e:
    print('Caesar test failed:', e)

print('\nTesting Feistel (all gates):')
feistel_plaintext = 'ABCDEFGH'  # even length
feistel_key = 'WXYZ'  # half length
for gate in ['XOR', 'AND', 'OR', 'NAND', 'NOR']:
    try:
        encrypted, _ = feistel_encrypt(feistel_plaintext, feistel_key, rounds=4, gate_type=gate)
        decrypted, _ = feistel_decrypt(encrypted, feistel_key, rounds=4, gate_type=gate)
        print(f'Feistel ({gate}) encryption:', encrypted)
        print(f'Feistel ({gate}) decryption:', decrypted)
        print(f'Feistel ({gate}) test passed:', decrypted == feistel_plaintext)
    except Exception as e:
        print(f'Feistel ({gate}) test failed:', e)

print('\nTesting Vigenere:')
try:
    plaintext = 'HELLO WORLD'
    key = 'key'
    encrypted = vigenere_encrypt(plaintext, key)
    decrypted = vigenere_decrypt(encrypted, key)
    print('Vigenere encryption:', encrypted)
    print('Vigenere decryption:', decrypted)
    print('Vigenere test passed:', decrypted == plaintext)
except Exception as e:
    print('Vigenere test failed:', e)

print('\nTesting RSA:')
try:
    plaintext = 'HELLO'
    # Small primes for demonstration: p=61, q=53, n=3233, e=17, d=2753
    public_key = '17,3233'
    private_key = '2753,3233'
    encrypted = rsa_encrypt(plaintext, public_key)
    decrypted = rsa_decrypt(encrypted, private_key)
    print('RSA encryption:', encrypted)
    print('RSA decryption:', decrypted)
    print('RSA test passed:', decrypted == plaintext)
except Exception as e:
    print('RSA test failed:', e)
