def xor_strings(s1, s2):
    """XOR two strings character by character."""
    return ''.join(chr(ord(a) ^ ord(b)) for a, b in zip(s1, s2))

def apply_logic_gate(a, b, gate_type='XOR'):
    """Apply the selected logic gate operation."""
    if gate_type == 'XOR':
        return chr(ord(a) ^ ord(b))
    elif gate_type == 'AND':
        return chr(ord(a) & ord(b))
    elif gate_type == 'OR':
        return chr(ord(a) | ord(b))
    elif gate_type == 'NAND':
        return chr(~(ord(a) & ord(b)) & 0xFF)
    elif gate_type == 'NOR':
        return chr(~(ord(a) | ord(b)) & 0xFF)
    return chr(ord(a) ^ ord(b))  # Default to XOR

def round_function(data, key, gate_type='XOR'):
    """A configurable round function using the selected logic gate."""
    return ''.join(apply_logic_gate(a, b, gate_type) for a, b in zip(data, key))

def feistel_encrypt(plaintext, key, rounds=4, gate_type='XOR'):
    """Encrypt plaintext using a Feistel cipher with configurable logic gate."""
    # Ensure even length
    if len(plaintext) % 2 != 0:
        plaintext += ' '
    
    # Pad key to match half of plaintext length if needed
    if len(key) < len(plaintext) // 2:
        key = (key * ((len(plaintext) // 2) // len(key) + 1))[:len(plaintext) // 2]

    n = len(plaintext)
    left = plaintext[:n//2]
    right = plaintext[n//2:]
    
    # Store steps for visualization
    steps = [{
        'type': 'initial',
        'left': left,
        'right': right,
        'key': key,
        'description': 'Input text split into left and right halves'
    }]

    for i in range(rounds):
        temp = right
        f_result = round_function(right, key, gate_type)
        right = ''.join(apply_logic_gate(a, b, gate_type) 
                       for a, b in zip(left, f_result))
        left = temp

        steps.append({
            'type': 'round',
            'round': i + 1,
            'left': left,
            'right': right,
            'f_output': f_result,
            'key': key,
            'gate': gate_type
        })

    result = left + right
    steps.append({
        'type': 'final',
        'left': left,
        'right': right,
        'result': result
    })

    return result, steps

def feistel_decrypt(ciphertext, key, rounds=4, gate_type='XOR'):
    """Decrypt ciphertext using a Feistel cipher with configurable logic gate."""
    # Pad key to match half of ciphertext length if needed
    if len(key) < len(ciphertext) // 2:
        key = (key * ((len(ciphertext) // 2) // len(key) + 1))[:len(ciphertext) // 2]

    n = len(ciphertext)
    left = ciphertext[:n//2]
    right = ciphertext[n//2:]

    # Store steps for visualization
    steps = [{
        'type': 'initial',
        'left': left,
        'right': right,
        'key': key
    }]

    for i in range(rounds):
        temp = left
        f_result = round_function(left, key, gate_type)
        left = ''.join(apply_logic_gate(a, b, gate_type) 
                      for a, b in zip(right, f_result))
        right = temp

        steps.append({
            'type': 'round',
            'round': i + 1,
            'left': left,
            'right': right,
            'f_output': f_result,
            'key': key,
            'gate': gate_type
        })

    result = left + right
    steps.append({
        'type': 'final',
        'left': left,
        'right': right,
        'result': result
    })

    return result, steps
