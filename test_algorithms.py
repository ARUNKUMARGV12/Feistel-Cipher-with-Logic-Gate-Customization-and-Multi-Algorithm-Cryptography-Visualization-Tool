# Simple test script for custom ciphers
from algorithms.aes import aes_encrypt, aes_decrypt
from algorithms.caesar import caesar_encrypt, caesar_decrypt
from algorithms.feistel import feistel_encrypt, feistel_decrypt
from algorithms.vigenere import vigenere_encrypt, vigenere_decrypt

print('Testing AES:')
try:
    key = 'abcdefghijklmnop'
    plaintext = 'HELLO WORLD'
    encrypted = aes_encrypt(plaintext, key)
    decrypted = aes_decrypt(encrypted, key)
    print('AES encryption:', encrypted)
    print('AES decryption:', decrypted)
    print('AES encryption test passed:', encrypted != plaintext and isinstance(encrypted, str))
    print('AES decryption test passed:', decrypted == plaintext)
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
    print('Caesar encryption test passed:', encrypted != plaintext and isinstance(encrypted, str))
    print('Caesar decryption test passed:', decrypted == plaintext)
except Exception as e:
    print('Caesar test failed:', e)

print('\nTesting Feistel:')
try:
    plaintext = '12345678'  # even length, numeric
    key = '4321'  # key length must be half of plaintext length
    encrypted = feistel_encrypt(plaintext, key)
    decrypted = feistel_decrypt(encrypted, key)
    print('Feistel encryption:', encrypted)
    print('Feistel decryption:', decrypted)
    print('Feistel encryption test passed:', encrypted != plaintext and isinstance(encrypted, str))
    print('Feistel decryption test passed:', decrypted == plaintext)
except Exception as e:
    print('Feistel test failed:', e)

print('\nTesting Vigenere:')
try:
    plaintext = 'HELLO WORLD'
    key = 'key'
    encrypted = vigenere_encrypt(plaintext, key)
    decrypted = vigenere_decrypt(encrypted, key)
    print('Vigenere encryption:', encrypted)
    print('Vigenere decryption:', decrypted)
    print('Vigenere encryption test passed:', encrypted != plaintext and isinstance(encrypted, str))
    print('Vigenere decryption test passed:', decrypted == plaintext)
except Exception as e:
    print('Vigenere test failed:', e)

print('\nTesting RSA:')
try:
    from algorithms.rsa import rsa_encrypt, rsa_decrypt
    plaintext = 'HELLO'
    # Small primes for demonstration: p=61, q=53, n=3233, e=17, d=2753
    public_key = '17,3233'
    private_key = '2753,3233'
    encrypted = rsa_encrypt(plaintext, public_key)
    decrypted = rsa_decrypt(encrypted, private_key)
    print('RSA encryption:', encrypted)
    print('RSA decryption:', decrypted)
    print('RSA encryption test passed:', encrypted != plaintext and isinstance(encrypted, str))
    print('RSA decryption test passed:', decrypted == plaintext)
except Exception as e:
    print('RSA test failed:', e)
