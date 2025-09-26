def clean_key(key):
    # Remove any quotes, spaces, parentheses, or trailing/leading whitespace
    return key.replace('"', '').replace("'", '').replace(' ', '').replace('(', '').replace(')', '').strip()

def rsa_encrypt(plaintext, public_key):
    # public_key: string like "e,n"
    public_key = clean_key(public_key)
    e, n = map(int, public_key.split(','))
    cipher = [pow(ord(char), e, n) for char in plaintext]
    return ' '.join(map(str, cipher))

def rsa_decrypt(ciphertext, private_key):
    # private_key: string like "d,n"
    private_key = clean_key(private_key)
    d, n = map(int, private_key.split(','))
    chars = [chr(pow(int(num), d, n)) for num in ciphertext.split()]
    return ''.join(chars)

def modular_exponentiation_steps(base, exponent, modulus):
    """Return step-by-step details of modular exponentiation using square-and-multiply."""
    steps = []
    result = 1
    base = base % modulus
    exp_bin = bin(exponent)[2:]
    for i, bit in enumerate(exp_bin):
        step = {
            'step': i + 1,
            'bit': bit,
            'result_before': result,
            'base': base,
            'exponent_bit': bit
        }
        result = (result * result) % modulus
        if bit == '1':
            result = (result * base) % modulus
            step['action'] = f"Multiply by base (bit=1): result = (result^2 * base) % modulus = {result}"
        else:
            step['action'] = f"Square only (bit=0): result = (result^2) % modulus = {result}"
        step['result_after'] = result
        steps.append(step)
    return steps

# Example usage in RSA encrypt/decrypt (not used in main function, for visualization only)
# modular_exponentiation_steps(ord(char), e, n)
