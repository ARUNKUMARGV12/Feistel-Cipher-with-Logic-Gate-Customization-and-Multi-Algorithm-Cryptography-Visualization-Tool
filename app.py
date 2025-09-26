from flask import Flask, request, jsonify, render_template
from algorithms.aes import aes_encrypt
from algorithms.caesar import caesar_encrypt
from algorithms.vigenere import vigenere_encrypt
from algorithms.feistel import feistel_encrypt
import requests

app = Flask(__name__)

GEMINI_API_KEY = "AIzaSyAE8H3X9GHrfgbHPj9551TEobsyY_Dr5bw"
GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent"

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/favicon.ico')
def favicon():
    return app.send_static_file('favicon.ico')

@app.route('/encrypt', methods=['POST'])
def encrypt():
    data = request.get_json()
    algorithm = data.get('algorithm')
    text = data.get('text')
    key = data.get('key')

    if not algorithm or not text:
        return jsonify({'error': 'Missing required fields'}), 400

    try:
        if algorithm == 'aes':
            if not key:
                return jsonify({'error': 'Key is required for AES'}), 400
            encrypted_text = aes_encrypt(text, key)
        elif algorithm == 'caesar':
            shift = data.get('shift')
            if not shift:
                return jsonify({'error': 'Shift is required for Caesar Cipher'}), 400
            encrypted_text = caesar_encrypt(text, int(shift))
        elif algorithm == 'vigenere':
            if not key:
                return jsonify({'error': 'Key is required for Vigenère Cipher'}), 400
            encrypted_text = vigenere_encrypt(text, key)
        elif algorithm == 'feistel':
            if not key:
                return jsonify({'error': 'Key is required for Feistel Cipher'}), 400
            encrypted_text = feistel_encrypt(text, key)
        else:
            return jsonify({'error': 'Unsupported algorithm'}), 400

        return jsonify({'encryptedText': encrypted_text, 'status': 'success'})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/gemini-chat', methods=['POST'])
def gemini_chat():
    data = request.get_json()
    question = data.get('question', '')
    if not question:
        return jsonify({'error': 'No question provided.'}), 400
    payload = {
        "contents": [
            {
                "role": "user",
                "parts": [
                    {"text": f"You are a helpful assistant. Answer any question related to cryptography in detail. If the question is not about cryptography, politely say you can only answer cryptography questions.\nUser: {question}"}
                ]
            }
        ]
    }
    try:
        response = requests.post(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.0-pro:generateContent?key=" + GEMINI_API_KEY,
            json=payload,
            headers={"Content-Type": "application/json"},
            timeout=15
        )
        if response.status_code == 200:
            data = response.json()
            answer = data.get('candidates', [{}])[0].get('content', {}).get('parts', [{}])[0].get('text', "Sorry, I couldn't get a response.")
            return jsonify({'answer': answer})
        else:
            return jsonify({'error': 'Gemini API error', 'details': response.text}), 500
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)
