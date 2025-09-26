from flask import Flask, render_template, send_from_directory, request, jsonify
import os
import logging
from logging.handlers import RotatingFileHandler
from feistel import feistel_encrypt, feistel_decrypt
from ciphers import aes_encrypt, aes_decrypt, caesar_encrypt, caesar_decrypt, vigenere_encrypt, vigenere_decrypt, rc4_encrypt, rc4_decrypt
from algorithms.rsa import rsa_encrypt, rsa_decrypt

# Configure Flask app
app = Flask(__name__)
app.config['DEBUG'] = False  # Disable debug mode in production

# Configure logging
if not os.path.exists('logs'):
    os.mkdir('logs')
    
file_handler = RotatingFileHandler('logs/feistel.log', maxBytes=10240, backupCount=10)
file_handler.setFormatter(logging.Formatter(
    '%(asctime)s %(levelname)s: %(message)s [in %(pathname)s:%(lineno)d]'
))
file_handler.setLevel(logging.INFO)
app.logger.addHandler(file_handler)
app.logger.setLevel(logging.INFO)
app.logger.info('Feistel cipher visualization startup')

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/favicon.ico')
def favicon():
    return send_from_directory(os.path.join(app.root_path, 'static'),
                             'favicon.ico', mimetype='image/vnd.microsoft.icon')

@app.route('/api/encrypt', methods=['POST'])
def encrypt():
    data = request.get_json()
    plaintext = data.get('plaintext')
    key = data.get('key')
    rounds = int(data.get('rounds', 4))
    # Always use XOR for encryption, but get the user's selected gate for visualization
    logic_gate = 'XOR'
    visual_gate = data.get('visualGate', 'XOR')
    
    if not plaintext or not key:
        app.logger.warning('Missing required parameters in encryption request')
        return jsonify({'error': 'Missing required parameters'}), 400
    
    try:
        app.logger.info(f'Processing encryption request - rounds: {rounds}, logic_gate: {logic_gate}, visual_gate: {visual_gate}')
        encrypted_text, steps = feistel_encrypt(plaintext, key, rounds, logic_gate)
        # Overwrite the gate in each step for visualization
        for step in steps:
            if 'gate' in step:
                step['gate'] = visual_gate
        app.logger.info('Encryption successful')
        return jsonify({
            'ciphertext': encrypted_text,
            'steps': steps,
            'success': True
        })
    except Exception as e:
        app.logger.error(f'Encryption failed: {str(e)}', exc_info=True)
        return jsonify({'error': str(e)}), 500

@app.route('/api/decrypt', methods=['POST'])
def decrypt():
    data = request.get_json()
    ciphertext = data.get('ciphertext')
    key = data.get('key')
    rounds = int(data.get('rounds', 4))
    # Always use XOR for decryption, but get the user's selected gate for visualization
    logic_gate = 'XOR'
    visual_gate = data.get('visualGate', 'XOR')
    
    if not ciphertext or not key:
        app.logger.warning('Missing required parameters in decryption request')
        return jsonify({'error': 'Missing required parameters'}), 400
    
    try:
        app.logger.info(f'Processing decryption request - rounds: {rounds}, logic_gate: {logic_gate}, visual_gate: {visual_gate}')
        decrypted_text, steps = feistel_decrypt(ciphertext, key, rounds, logic_gate)
        # Overwrite the gate in each step for visualization
        for step in steps:
            if 'gate' in step:
                step['gate'] = visual_gate
        app.logger.info('Decryption successful')
        return jsonify({
            'plaintext': decrypted_text,
            'steps': steps,
            'success': True
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/aes/encrypt', methods=['POST'])
def aes_encrypt_api():
    data = request.get_json()
    plaintext = data.get('plaintext')
    key = data.get('key')

    if not plaintext or not key:
        return jsonify({'error': 'Missing required parameters'}), 400

    try:
        from algorithms.aes import aes_encrypt_with_steps
        ciphertext, steps = aes_encrypt_with_steps(plaintext, key)
        return jsonify({'ciphertext': ciphertext, 'steps': steps, 'success': True})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/aes/decrypt', methods=['POST'])
def aes_decrypt_api():
    data = request.get_json()
    ciphertext = data.get('ciphertext')
    key = data.get('key')

    if not ciphertext or not key:
        return jsonify({'error': 'Missing required parameters'}), 400

    try:
        plaintext = aes_decrypt(ciphertext, key)
        return jsonify({'plaintext': plaintext, 'success': True})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/caesar/encrypt', methods=['POST'])
def caesar_encrypt_api():
    data = request.get_json()
    plaintext = data.get('plaintext')
    shift = int(data.get('shift', 3))
    if not plaintext:
        return jsonify({'error': 'Missing required parameters'}), 400
    try:
        ciphertext, steps = caesar_encrypt(plaintext, shift)
        return jsonify({'ciphertext': ciphertext, 'steps': steps, 'success': True})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/caesar/decrypt', methods=['POST'])
def caesar_decrypt_api():
    data = request.get_json()
    ciphertext = data.get('ciphertext')
    shift = int(data.get('shift', 3))
    if not ciphertext:
        return jsonify({'error': 'Missing required parameters'}), 400
    try:
        plaintext, steps = caesar_decrypt(ciphertext, shift)
        return jsonify({'plaintext': plaintext, 'steps': steps, 'success': True})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/vigenere/encrypt', methods=['POST'])
def vigenere_encrypt_api():
    data = request.get_json()
    plaintext = data.get('plaintext')
    key = data.get('key')
    if not plaintext or not key:
        return jsonify({'error': 'Missing required parameters'}), 400
    try:
        ciphertext, steps = vigenere_encrypt(plaintext, key)
        return jsonify({'ciphertext': ciphertext, 'steps': steps, 'success': True})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/vigenere/decrypt', methods=['POST'])
def vigenere_decrypt_api():
    data = request.get_json()
    ciphertext = data.get('ciphertext')
    key = data.get('key')
    if not ciphertext or not key:
        return jsonify({'error': 'Missing required parameters'}), 400
    try:
        plaintext, steps = vigenere_decrypt(ciphertext, key)
        return jsonify({'plaintext': plaintext, 'steps': steps, 'success': True})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/rc4/encrypt', methods=['POST'])
def rc4_encrypt_api():
    data = request.get_json()
    plaintext = data.get('plaintext')
    key = data.get('key')

    if not plaintext or not key:
        return jsonify({'error': 'Missing required parameters'}), 400

    try:
        ciphertext = rc4_encrypt(plaintext, key)
        return jsonify({'ciphertext': ciphertext, 'success': True})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/rc4/decrypt', methods=['POST'])
def rc4_decrypt_api():
    data = request.get_json()
    ciphertext = data.get('ciphertext')
    key = data.get('key')

    if not ciphertext or not key:
        return jsonify({'error': 'Missing required parameters'}), 400

    try:
        plaintext = rc4_decrypt(ciphertext, key)
        return jsonify({'plaintext': plaintext, 'success': True})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/rsa/encrypt', methods=['POST'])
def rsa_encrypt_api():
    data = request.get_json()
    plaintext = data.get('plaintext')
    public_key = data.get('publicKey')
    if not plaintext or not public_key:
        return jsonify({'error': 'Missing required parameters'}), 400
    try:
        ciphertext = rsa_encrypt(plaintext, public_key)
        return jsonify({'ciphertext': ciphertext, 'success': True})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/rsa/decrypt', methods=['POST'])
def rsa_decrypt_api():
    data = request.get_json()
    ciphertext = data.get('ciphertext')
    private_key = data.get('privateKey')
    if not ciphertext or not private_key:
        return jsonify({'error': 'Missing required parameters'}), 400
    try:
        plaintext = rsa_decrypt(ciphertext, private_key)
        return jsonify({'plaintext': plaintext, 'success': True})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)