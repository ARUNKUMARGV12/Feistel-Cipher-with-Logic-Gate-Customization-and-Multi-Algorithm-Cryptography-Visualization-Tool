document.addEventListener('DOMContentLoaded', function() {
    const algorithmDropdown = document.getElementById('algorithm-dropdown');
    const inputsDiv = document.getElementById('inputs');
    const encryptBtn = document.getElementById('encrypt-btn');
    const decryptBtn = document.getElementById('decrypt-btn');
    const outputDiv = document.getElementById('output');
    const visualizationContainer = document.getElementById('visualization-container');

    algorithmDropdown.addEventListener('change', updateAlgorithm);
    encryptBtn.addEventListener('click', () => processText('encrypt'));
    decryptBtn.addEventListener('click', () => processText('decrypt'));

    function updateAlgorithm() {
        const selectedAlgorithm = algorithmDropdown.value;
        renderInputs(selectedAlgorithm);
    }

    // Add floating label effect
    document.addEventListener('focusin', function(e) {
        if (e.target.classList.contains('floating-label-input')) {
            e.target.parentNode.classList.add('active');
        }
    });
    document.addEventListener('focusout', function(e) {
        if (e.target.classList.contains('floating-label-input')) {
            if (!e.target.value) {
                e.target.parentNode.classList.remove('active');
            }
        }
    });

    // Enhance renderInputs to use floating label classes
    function renderInputs(algorithm) {
        inputsDiv.innerHTML = '';

        if (algorithm === 'AES') {
            inputsDiv.innerHTML = `
                <div class="floating-label">
                    <input type="text" id="plaintext" class="floating-label-input" placeholder=" " autocomplete="off">
                    <label for="plaintext">Plaintext</label>
                </div>
                <div class="floating-label">
                    <input type="text" id="key" class="floating-label-input" placeholder=" " autocomplete="off">
                    <label for="key">Key (16 chars)</label>
                </div>
            `;
        } else if (algorithm === 'Caesar Cipher') {
            inputsDiv.innerHTML = `
                <div class="mb-3">
                    <label for="plaintext" class="form-label">Plaintext</label>
                    <input type="text" id="plaintext" class="form-control" autocomplete="off">
                </div>
                <div class="mb-3">
                    <label for="shift" class="form-label">Shift</label>
                    <input type="number" id="shift" class="form-control" autocomplete="off">
                </div>
            `;
        } else if (algorithm === 'Vigenère Cipher') {
            inputsDiv.innerHTML = `
                <div class="floating-label">
                    <input type="text" id="plaintext" class="floating-label-input" placeholder=" " autocomplete="off">
                    <label for="plaintext">Plaintext</label>
                </div>
                <div class="floating-label">
                    <input type="text" id="key" class="floating-label-input" placeholder=" " autocomplete="off">
                    <label for="key">Key</label>
                </div>
            `;
        } else if (algorithm === 'Feistel Cipher') {
            inputsDiv.innerHTML = `
                <div class="floating-label">
                    <input type="text" id="plaintext" class="floating-label-input" placeholder=" " autocomplete="off">
                    <label for="plaintext">Plaintext</label>
                </div>
                <div class="floating-label">
                    <input type="text" id="key" class="floating-label-input" placeholder=" " autocomplete="off">
                    <label for="key">Key</label>
                </div>
                <div class="floating-label">
                    <input type="number" id="rounds" class="floating-label-input" placeholder=" " autocomplete="off">
                    <label for="rounds">Rounds</label>
                </div>
                <div class="floating-label">
                    <select id="logic-gate" class="floating-label-input">
                        <option value="XOR">XOR</option>
                        <option value="AND">AND</option>
                        <option value="OR">OR</option>
                        <option value="NAND">NAND</option>
                        <option value="NOR">NOR</option>
                    </select>
                    <label for="logic-gate">Logic Gate</label>
                </div>
            `;
        } else if (algorithm === 'RSA') {
            inputsDiv.innerHTML = `
                <div class="floating-label">
                    <input type="text" id="plaintext" class="floating-label-input" placeholder=" " autocomplete="off">
                    <label for="plaintext">Plaintext</label>
                </div>
                <div class="floating-label">
                    <input type="text" id="publicKey" class="floating-label-input" placeholder=" " autocomplete="off">
                    <label for="publicKey">Public Key (e,n)</label>
                </div>
                <div class="floating-label">
                    <input type="text" id="privateKey" class="floating-label-input" placeholder=" " autocomplete="off">
                    <label for="privateKey">Private Key (d,n)</label>
                </div>
            `;
        }
    }

    function processText(action) {
        const algorithm = algorithmDropdown.value;
        const text = document.getElementById('plaintext') ? document.getElementById('plaintext').value : '';
        const key = document.getElementById('key') ? document.getElementById('key').value : null;
        const shift = document.getElementById('shift') ? document.getElementById('shift').value : null;
        const rounds = document.getElementById('rounds') ? document.getElementById('rounds').value : null;

        let url = '';
        let payload = {};

        if (algorithm === 'Feistel Cipher') {
            url = action === 'encrypt' ? '/api/encrypt' : '/api/decrypt';
            const logicGate = document.getElementById('logic-gate') ? document.getElementById('logic-gate').value : 'XOR';
            // Always use XOR for encryption/decryption, but pass the selected gate for visualization
            if (action === 'encrypt') {
                payload = { plaintext: text, key, rounds: rounds || 4, logicGate: 'XOR', visualGate: logicGate };
            } else {
                payload = { ciphertext: text, key, rounds: rounds || 4, logicGate: 'XOR', visualGate: logicGate };
            }
        } else if (algorithm === 'AES') {
            url = action === 'encrypt' ? '/api/aes/encrypt' : '/api/aes/decrypt';
            if (action === 'encrypt') {
                payload = { plaintext: text, key };
            } else {
                payload = { ciphertext: text, key };
            }
        } else if (algorithm === 'Caesar Cipher') {
            url = action === 'encrypt' ? '/api/caesar/encrypt' : '/api/caesar/decrypt';
            if (action === 'encrypt') {
                payload = { plaintext: text, shift };
            } else {
                payload = { ciphertext: text, shift };
            }
        } else if (algorithm === 'Vigenère Cipher') {
            url = action === 'encrypt' ? '/api/vigenere/encrypt' : '/api/vigenere/decrypt';
            if (action === 'encrypt') {
                payload = { plaintext: text, key };
            } else {
                payload = { ciphertext: text, key };
            }
        } else if (algorithm === 'RC4') {
            url = action === 'encrypt' ? '/api/rc4/encrypt' : '/api/rc4/decrypt';
            if (action === 'encrypt') {
                payload = { plaintext: text, key };
            } else {
                payload = { ciphertext: text, key };
            }
        } else if (algorithm === 'RSA') {
            url = action === 'encrypt' ? '/api/rsa/encrypt' : '/api/rsa/decrypt';
            if (action === 'encrypt') {
                const publicKey = document.getElementById('publicKey') ? document.getElementById('publicKey').value : '';
                payload = { plaintext: text, publicKey };
            } else {
                const privateKey = document.getElementById('privateKey') ? document.getElementById('privateKey').value : '';
                payload = { ciphertext: text, privateKey };
            }
        }

        fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        })
        .then(async response => {
            const contentType = response.headers.get('content-type');
            if (!response.ok) {
                let errorText = await response.text();
                throw new Error('Server error: ' + errorText);
            }
            if (contentType && contentType.includes('application/json')) {
                return response.json();
            } else {
                let text = await response.text();
                throw new Error('Unexpected response: ' + text);
            }
        })
        .then(data => {
            if (data.error) {
                outputDiv.textContent = 'Error: ' + data.error;
            } else if (algorithm === 'RSA' && data.ciphertext) {
                outputDiv.textContent = data.ciphertext;
            } else if (algorithm === 'RSA' && data.plaintext) {
                outputDiv.textContent = data.plaintext;
            } else {
                outputDiv.textContent = data.ciphertext || data.result || data.encryptedText || data.plaintext || 'Success!';
            }
            showVisualization(algorithm, data.steps);
        })
        .catch(err => {
            outputDiv.textContent = 'Request failed: ' + err.message;
        });
    }

    function visualizeEncryption(algorithm, steps) {
        visualizationContainer.innerHTML = '';

        if (algorithm === 'Caesar Cipher' && steps && steps.mapping) {
            // Caesar: Show original and shifted alphabet rows
            const { original, shifted, mapping } = steps;
            const table = document.createElement('table');
            table.className = 'viz-table';
            let tr1 = document.createElement('tr');
            let tr2 = document.createElement('tr');
            for (let i = 0; i < original.length; i++) {
                let td1 = document.createElement('td');
                td1.textContent = original[i];
                let td2 = document.createElement('td');
                td2.textContent = shifted[i];
                tr1.appendChild(td1);
                tr2.appendChild(td2);
            }
            table.appendChild(tr1);
            table.appendChild(tr2);
            visualizationContainer.appendChild(table);
            // Draw arrows for mapping (optional, can use SVG)
        } else if (algorithm === 'Vigenère Cipher' && steps && steps.rows) {
            // Vigenère: Show plaintext, key, and encrypted rows
            const { plaintextRow, keyRow, encryptedRow } = steps.rows;
            const table = document.createElement('table');
            table.className = 'viz-table';
            let tr1 = document.createElement('tr');
            let tr2 = document.createElement('tr');
            let tr3 = document.createElement('tr');
            for (let i = 0; i < plaintextRow.length; i++) {
                let td1 = document.createElement('td');
                td1.textContent = plaintextRow[i];
                let td2 = document.createElement('td');
                td2.textContent = keyRow[i];
                let td3 = document.createElement('td');
                td3.textContent = encryptedRow[i];
                tr1.appendChild(td1);
                tr2.appendChild(td2);
                tr3.appendChild(td3);
            }
            table.appendChild(tr1);
            table.appendChild(tr2);
            table.appendChild(tr3);
            visualizationContainer.appendChild(table);
        } else if (algorithm === 'Feistel Cipher' && steps && steps.rounds) {
            // Feistel: Show L/R halves per round
            steps.rounds.forEach((round, idx) => {
                const div = document.createElement('div');
                div.className = 'feistel-round';
                div.innerHTML = `<b>Round ${idx + 1}</b>: L = ${round.L}, R = ${round.R}, Key = ${round.key}, Output = ${round.output}`;
                visualizationContainer.appendChild(div);
            });
        } else if (algorithm === 'AES' && steps && steps.rounds) {
            // AES: Show state matrix per round (simplified)
            steps.rounds.forEach((round, idx) => {
                const div = document.createElement('div');
                div.className = 'aes-round';
                div.innerHTML = `<b>Round ${idx + 1}</b>:<br>State: <pre>${round.state}</pre>Key: ${round.key}`;
                visualizationContainer.appendChild(div);
            });
        } else {
            visualizationContainer.textContent = 'No visualization available for this algorithm.';
        }
    }

    // Caesar Cipher Visualization with D3.js
    function visualizeCaesar(steps) {
        const container = d3.select("#visualization-container").html("");
        const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
        const svg = container.append("svg")
            .attr("width", 600)
            .attr("height", 80 + steps.length * 40);
        // Draw alphabet ruler
        svg.selectAll(".alpha-label")
            .data(alphabet)
            .enter()
            .append("text")
            .attr("x", (d, i) => 30 + i * 20)
            .attr("y", 30)
            .attr("class", "alpha-label")
            .attr("font-size", 16)
            .attr("text-anchor", "middle")
            .text(d => d);
        // Animate each step
        steps.forEach((step, i) => {
            if (!step.original.match(/[a-zA-Z]/)) return;
            const origIdx = alphabet.indexOf(step.original.toUpperCase());
            const shiftIdx = alphabet.indexOf(step.shifted.toUpperCase());
            // Draw original letter
            svg.append("text")
                .attr("x", 30 + origIdx * 20)
                .attr("y", 60 + i * 30)
                .attr("font-size", 18)
                .attr("fill", "#007bff")
                .attr("text-anchor", "middle")
                .text(step.original);
            // Draw arrow
            svg.append("line")
                .attr("x1", 30 + origIdx * 20)
                .attr("y1", 65 + i * 30)
                .attr("x2", 30 + shiftIdx * 20)
                .attr("y2", 65 + i * 30)
                .attr("stroke", "#28a745")
                .attr("stroke-width", 2)
                .attr("marker-end", "url(#arrowhead)");
            // Draw shifted letter
            svg.append("text")
                .attr("x", 30 + shiftIdx * 20)
                .attr("y", 60 + i * 30)
                .attr("font-size", 18)
                .attr("fill", "#dc3545")
                .attr("text-anchor", "middle")
                .text(step.shifted);
        });
        // Arrowhead marker
        svg.append("defs").append("marker")
            .attr("id", "arrowhead")
            .attr("viewBox", "0 0 10 10")
            .attr("refX", 8)
            .attr("refY", 5)
            .attr("markerWidth", 6)
            .attr("markerHeight", 6)
            .attr("orient", "auto-start-reverse")
            .append("path")
            .attr("d", "M 0 0 L 10 5 L 0 10 z")
            .attr("fill", "#28a745");
    }

    // Vigenère Cipher Visualization with D3.js
    function visualizeVigenere(steps, action) {
        const container = d3.select("#visualization-container").html("");
        const rowLabels = action === 'encrypt' ? ['Plaintext', 'Key', 'Ciphertext'] : ['Ciphertext', 'Key', 'Plaintext'];
        const row1 = steps.map(s => action === 'encrypt' ? s.plain : s.cipher);
        const row2 = steps.map(s => s.key);
        const row3 = steps.map(s => s.result);
        const table = container.append("table").attr("class", "table table-bordered text-center align-middle");
        [rowLabels, row1, row2, row3].forEach((row, i) => {
            const tr = table.append("tr");
            if (i === 0) {
                row.forEach(label => tr.append("th").text(label));
            } else {
                row.forEach(cell => tr.append("td").text(cell));
            }
        });
        // Animate per-character shift
        steps.forEach((step, idx) => {
            if (step.key && step.key !== '') {
                table.selectAll("tr").filter((d, i) => i === 2)
                    .selectAll("td").filter((d, i) => i === idx)
                    .transition().duration(500)
                    .style("background", "#ffe066");
                table.selectAll("tr").filter((d, i) => i === 3)
                    .selectAll("td").filter((d, i) => i === idx)
                    .transition().delay(500).duration(500)
                    .style("background", "#b2f2ff");
            }
        });
    }

    // Feistel Cipher Visualization with D3.js
    function visualizeFeistel(steps) {
        const container = d3.select("#visualization-container").html("");
        steps.forEach((step, idx) => {
            if (step.type === 'initial') {
                container.append("div").attr("class", "mb-2")
                    .html(`<b>Initial Split:</b> L = <span class='text-primary'>${step.left}</span>, R = <span class='text-success'>${step.right}</span> (Key: <span class='text-warning'>${step.key}</span>)`);
            } else if (step.type === 'round') {
                const roundDiv = container.append("div").attr("class", "card mb-2 p-2 bg-light");
                roundDiv.append("div").html(`<b>Round ${step.round}:</b> L = <span class='text-primary'>${step.left}</span>, R = <span class='text-success'>${step.right}</span>`);
                roundDiv.append("div").html(`f(R, Key) = <span class='text-info'>${step.f_output}</span> (Gate: ${step.gate})`);
            } else if (step.type === 'final') {
                container.append("div").attr("class", "mt-2")
                    .html(`<b>Final Output:</b> <span class='text-danger'>${step.result}</span>`);
            }
        });
    }

    // Educational AES Visualization
    function visualizeAES() {
        const container = d3.select("#visualization-container").html("");
        container.append("div")
            .attr("class", "aes-edu-viz")
            .html(`
                <b>How AES Works (Simplified):</b><br>
                <ul>
                    <li>1. <b>Key Expansion</b>: The key is expanded into round keys.</li>
                    <li>2. <b>Initial Round</b>: AddRoundKey (XOR state with first round key).</li>
                    <li>3. <b>Rounds</b>: Each round consists of SubBytes, ShiftRows, MixColumns, and AddRoundKey.</li>
                    <li>4. <b>Final Round</b>: SubBytes, ShiftRows, AddRoundKey (no MixColumns).</li>
                </ul>
                <i>This visualization is educational and does not show internal state for each round.</i>
            `);
    }

    // Educational RSA Visualization
    function visualizeRSA() {
        const container = d3.select("#visualization-container").html("");
        container.append("div")
            .attr("class", "rsa-edu-viz")
            .html(`
                <b>How RSA Works (Simplified):</b><br>
                <ul>
                    <li>1. <b>Key Generation</b>: Choose primes p, q. Compute n = p × q, φ(n) = (p-1)(q-1).</li>
                    <li>2. <b>Public Key</b>: (e, n), <b>Private Key</b>: (d, n), where e × d ≡ 1 (mod φ(n)).</li>
                    <li>3. <b>Encryption</b>: For each character, compute c = m<sup>e</sup> mod n.</li>
                    <li>4. <b>Decryption</b>: For each number, compute m = c<sup>d</sup> mod n.</li>
                </ul>
                <i>This visualization is educational and does not show step-by-step modular exponentiation.</i>
            `);
    }

    // Step-by-step modular exponentiation visualization for RSA
    function visualizeRSAModularExponentiation(base, exponent, modulus) {
        const container = d3.select("#visualization-container").html("");
        let steps = [];
        let result = 1;
        base = base % modulus;
        const expBin = exponent.toString(2);
        for (let i = 0; i < expBin.length; i++) {
            const bit = expBin[i];
            let before = result;
            result = (result * result) % modulus;
            let action = '';
            if (bit === '1') {
                result = (result * base) % modulus;
                action = `Multiply by base (bit=1): result = (result^2 * base) % modulus = ${result}`;
            } else {
                action = `Square only (bit=0): result = (result^2) % modulus = ${result}`;
            }
            steps.push({
                step: i + 1,
                bit,
                result_before: before,
                base,
                exponent_bit: bit,
                action,
                result_after: result
            });
        }
        // Render steps
        const table = container.append("table").attr("class", "table table-bordered text-center align-middle");
        const header = table.append("tr");
        ["Step", "Bit", "Result Before", "Base", "Action", "Result After"].forEach(h => header.append("th").text(h));
        steps.forEach(s => {
            const tr = table.append("tr");
            tr.append("td").text(s.step);
            tr.append("td").text(s.bit);
            tr.append("td").text(s.result_before);
            tr.append("td").text(s.base);
            tr.append("td").text(s.action);
            tr.append("td").text(s.result_after);
        });
    }

    // Enhanced RSA Visualization: Show each mathematical step for the first character
    function visualizeRSAWithSteps(plaintext, publicKey, privateKey) {
        const container = d3.select("#visualization-container").html("");
        container.append("div")
            .attr("class", "rsa-edu-viz")
            .html(`
                <b>How RSA Works (Step-by-Step Example):</b><br>
                <ul>
                    <li>1. <b>Key Generation</b>: Choose primes p, q. Compute n = p × q, φ(n) = (p-1)(q-1).</li>
                    <li>2. <b>Public Key</b>: (e, n), <b>Private Key</b>: (d, n), where e × d ≡ 1 (mod φ(n)).</li>
                    <li>3. <b>Encryption</b>: For each character, compute c = m<sup>e</sup> mod n.</li>
                    <li>4. <b>Decryption</b>: For each number, compute m = c<sup>d</sup> mod n.</li>
                </ul>
                <i>Below is a step-by-step modular exponentiation for the first character.</i>
            `);
        if (!plaintext || !publicKey || !privateKey) return;
        // Parse keys
        let [e, n] = publicKey.split(',').map(x => parseInt(x.replace(/['"\s]/g, '')));
        let [d] = privateKey.split(',').map(x => parseInt(x.replace(/['"\s]/g, '')));
        const char = plaintext[0];
        const m = char.charCodeAt(0);
        // Encryption steps
        container.append("div").html(`<b>Encrypting '${char}' (m=${m}):</b>`);
        visualizeRSAModularExponentiation(m, e, n);
        // For demonstration, compute c
        let c = 1;
        let base = m % n;
        let exp = e;
        let expBin = exp.toString(2);
        for (let i = 0; i < expBin.length; i++) {
            c = (c * c) % n;
            if (expBin[i] === '1') c = (c * base) % n;
        }
        container.append("div").html(`<b>Encrypted value (c):</b> ${c}`);
        // Decryption steps
        container.append("div").html(`<b>Decrypting c=${c}:</b>`);
        visualizeRSAModularExponentiation(c, d, n);
        // For demonstration, compute m'
        let m2 = 1;
        base = c % n;
        exp = d;
        expBin = exp.toString(2);
        for (let i = 0; i < expBin.length; i++) {
            m2 = (m2 * m2) % n;
            if (expBin[i] === '1') m2 = (m2 * base) % n;
        }
        container.append("div").html(`<b>Decrypted value (m):</b> ${m2} (char: '${String.fromCharCode(m2)}')`);
    }

    // --- AES Step-by-Step Visualization ---
    function showAESVisualization(steps) {
        visualizationContainer.innerHTML = '';
        if (!steps || !Array.isArray(steps) || steps.length === 0) {
            visualizationContainer.textContent = 'No AES steps to visualize.';
            return;
        }
        let currentStep = 0;
        // Navigation controls
        const navDiv = document.createElement('div');
        navDiv.style.display = 'flex';
        navDiv.style.justifyContent = 'center';
        navDiv.style.gap = '12px';
        navDiv.style.marginBottom = '12px';
        const prevBtn = document.createElement('button');
        prevBtn.textContent = 'Prev';
        prevBtn.className = 'btn btn-secondary btn-sm';
        const nextBtn = document.createElement('button');
        nextBtn.textContent = 'Next';
        nextBtn.className = 'btn btn-secondary btn-sm';
        navDiv.appendChild(prevBtn);
        navDiv.appendChild(nextBtn);
        visualizationContainer.appendChild(navDiv);
        const stepDiv = document.createElement('div');
        visualizationContainer.appendChild(stepDiv);
        function renderStep(idx) {
            stepDiv.innerHTML = '';
            const step = steps[idx];
            const prev = idx > 0 ? steps[idx - 1] : null;
            const title = document.createElement('h4');
            title.innerHTML = `<b>Step ${idx + 1}: ${step.step}</b>`;
            stepDiv.appendChild(title);
            const desc = document.createElement('div');
            desc.innerHTML = `<i>${step.desc}</i>`;
            stepDiv.appendChild(desc);
            // State matrix
            const stateTable = document.createElement('table');
            stateTable.className = 'table table-bordered text-center align-middle';
            step.state.forEach((row, r) => {
                const tr = document.createElement('tr');
                row.forEach((cell, c) => {
                    const td = document.createElement('td');
                    td.textContent = typeof cell === 'number' ? cell : cell.charCodeAt(0);
                    // Highlight if changed from previous step
                    if (prev && prev.state && prev.state[r][c] !== cell) {
                        td.style.background = '#ffe066';
                    }
                    tr.appendChild(td);
                });
                stateTable.appendChild(tr);
            });
            stepDiv.appendChild(document.createTextNode('State:'));
            stepDiv.appendChild(stateTable);
            // Key matrix
            const keyTable = document.createElement('table');
            keyTable.className = 'table table-bordered text-center align-middle';
            step.key.forEach((row, r) => {
                const tr = document.createElement('tr');
                row.forEach((cell, c) => {
                    const td = document.createElement('td');
                    td.textContent = typeof cell === 'number' ? cell : cell.charCodeAt(0);
                    tr.appendChild(td);
                });
                keyTable.appendChild(tr);
            });
            stepDiv.appendChild(document.createTextNode('Key:'));
            stepDiv.appendChild(keyTable);
        }
        renderStep(currentStep);
        prevBtn.onclick = () => {
            if (currentStep > 0) {
                currentStep--;
                renderStep(currentStep);
            }
        };
        nextBtn.onclick = () => {
            if (currentStep < steps.length - 1) {
                currentStep++;
                renderStep(currentStep);
            }
        };
    }

    // --- Vigenère Cipher Step-by-Step Visualization ---
    function showVigenereVisualization(steps, action) {
        visualizationContainer.innerHTML = '';
        if (!steps || !Array.isArray(steps) || steps.length === 0) {
            visualizationContainer.textContent = 'No Vigenère steps to visualize.';
            return;
        }
        let currentStep = 0;
        // Navigation controls
        const navDiv = document.createElement('div');
        navDiv.style.display = 'flex';
        navDiv.style.justifyContent = 'center';
        navDiv.style.gap = '12px';
        navDiv.style.marginBottom = '12px';
        const prevBtn = document.createElement('button');
        prevBtn.textContent = 'Prev';
        prevBtn.className = 'btn btn-secondary btn-sm';
        const nextBtn = document.createElement('button');
        nextBtn.textContent = 'Next';
        nextBtn.className = 'btn btn-secondary btn-sm';
        navDiv.appendChild(prevBtn);
        navDiv.appendChild(nextBtn);
        visualizationContainer.appendChild(navDiv);
        const stepDiv = document.createElement('div');
        visualizationContainer.appendChild(stepDiv);
        function renderStep(idx) {
            stepDiv.innerHTML = '';
            const step = steps[idx];
            const title = document.createElement('h4');
            title.innerHTML = `<b>Step ${idx + 1}:</b> ${action === 'encrypt' ? 'Encrypt' : 'Decrypt'} <span style='color:#00e6d8;'>${step.plain || step.cipher}</span> with key <span style='color:#ffb3c6;'>${step.key}</span>`;
            stepDiv.appendChild(title);
            // Table for mapping
            const table = document.createElement('table');
            table.className = 'table table-bordered text-center align-middle';
            const tr1 = document.createElement('tr');
            const tr2 = document.createElement('tr');
            const tr3 = document.createElement('tr');
            // Labels
            const th1 = document.createElement('th'); th1.textContent = action === 'encrypt' ? 'Plaintext' : 'Ciphertext';
            const th2 = document.createElement('th'); th2.textContent = 'Key';
            const th3 = document.createElement('th'); th3.textContent = action === 'encrypt' ? 'Ciphertext' : 'Plaintext';
            tr1.appendChild(th1); tr2.appendChild(th2); tr3.appendChild(th3);
            // Data
            const td1 = document.createElement('td'); td1.textContent = step.plain || step.cipher; tr1.appendChild(td1);
            const td2 = document.createElement('td'); td2.textContent = step.key; tr2.appendChild(td2);
            const td3 = document.createElement('td'); td3.textContent = step.result; tr3.appendChild(td3);
            // Highlight
            td1.style.background = '#b2f2ff';
            td2.style.background = '#ffe066';
            td3.style.background = '#e07a8c22';
            table.appendChild(tr1); table.appendChild(tr2); table.appendChild(tr3);
            stepDiv.appendChild(table);
            // Explanation
            const expl = document.createElement('div');
            expl.style.marginTop = '8px';
            expl.innerHTML = `<i>${action === 'encrypt' ? 'Encrypt' : 'Decrypt'} <b>${step.plain || step.cipher}</b> using key <b>${step.key}</b> (shift: ${step.shift}) → <b>${step.result}</b></i>`;
            stepDiv.appendChild(expl);
        }
        renderStep(currentStep);
        prevBtn.onclick = () => {
            if (currentStep > 0) {
                currentStep--;
                renderStep(currentStep);
            }
        };
        nextBtn.onclick = () => {
            if (currentStep < steps.length - 1) {
                currentStep++;
                renderStep(currentStep);
            }
        };
    }

    // --- Feistel Cipher Step-by-Step Interactive Visualization ---
    function showFeistelVisualization(steps) {
        visualizationContainer.innerHTML = '';
        if (!steps || !Array.isArray(steps) || steps.length === 0) {
            visualizationContainer.textContent = 'No Feistel steps to visualize.';
            return;
        }
        // Split steps into initial, rounds, final
        const initial = steps.find(s => s.type === 'initial');
        const rounds = steps.filter(s => s.type === 'round');
        const final = steps.find(s => s.type === 'final');
        let currentStep = 0;
        // Initial Split
        if (initial) {
            const initialDiv = document.createElement('div');
            initialDiv.className = 'feistel-initial-split';
            initialDiv.innerHTML = `<b>Initial Split:</b> L = <span class='text-primary'>${initial.left}</span>, R = <span class='text-success'>${initial.right}</span> (Key: <span class='text-warning'>${initial.key}</span>)`;
            visualizationContainer.appendChild(initialDiv);
        }
        // Navigation controls
        const navDiv = document.createElement('div');
        navDiv.id = 'feistel-nav-controls';
        const prevBtn = document.createElement('button');
        prevBtn.textContent = 'Prev';
        const nextBtn = document.createElement('button');
        nextBtn.textContent = 'Next';
        const playBtn = document.createElement('button');
        playBtn.textContent = 'Play';
        const resetBtn = document.createElement('button');
        resetBtn.textContent = 'Reset';
        navDiv.appendChild(prevBtn);
        navDiv.appendChild(playBtn);
        navDiv.appendChild(nextBtn);
        navDiv.appendChild(resetBtn);
        visualizationContainer.appendChild(navDiv);
        // Step container
        const stepDiv = document.createElement('div');
        visualizationContainer.appendChild(stepDiv);
        // Final Output
        let finalDiv = null;
        if (final) {
            finalDiv = document.createElement('div');
            finalDiv.className = 'feistel-final-output';
            finalDiv.innerHTML = `<b>Final Output:</b> <span class='text-danger'>${final.result}</span>`;
        }
        function renderStep(idx) {
            stepDiv.innerHTML = '';
            rounds.forEach((step, i) => {
                const div = document.createElement('div');
                div.className = 'feistel-round' + (i === idx ? ' active' : '');
                div.innerHTML = `
                    <span class='feistel-round-title'>Round ${step.round}:</span>
                    <span class='feistel-lr'>L = <span class='feistel-l'>${step.left}</span>, R = <span class='feistel-r'>${step.right}</span></span>
                    <span class='feistel-f'>f(R, Key) = <span class='feistel-xor'>${step.f_output}</span> (Gate: <span class='feistel-key'>${step.gate}</span>)</span>
                `;
                if (i === idx) div.classList.add('active');
                stepDiv.appendChild(div);
            });
            // Only show the current round
            Array.from(stepDiv.children).forEach((el, i) => {
                el.style.display = i === idx ? 'block' : 'none';
            });
            // Show/hide final output
            if (finalDiv) {
                if (idx === rounds.length - 1) {
                    if (!finalDiv.parentNode) visualizationContainer.appendChild(finalDiv);
                } else {
                    if (finalDiv.parentNode) finalDiv.parentNode.removeChild(finalDiv);
                }
            }
            prevBtn.disabled = idx === 0;
            nextBtn.disabled = idx === rounds.length - 1;
        }
        let playInterval = null;
        function playSteps() {
            if (playInterval) return;
            playBtn.textContent = 'Pause';
            playInterval = setInterval(() => {
                if (currentStep < rounds.length - 1) {
                    currentStep++;
                    renderStep(currentStep);
                } else {
                    clearInterval(playInterval);
                    playInterval = null;
                    playBtn.textContent = 'Play';
                }
            }, 900);
        }
        function pauseSteps() {
            if (playInterval) {
                clearInterval(playInterval);
                playInterval = null;
                playBtn.textContent = 'Play';
            }
        }
        prevBtn.onclick = () => { pauseSteps(); if (currentStep > 0) { currentStep--; renderStep(currentStep); } };
        nextBtn.onclick = () => { pauseSteps(); if (currentStep < rounds.length - 1) { currentStep++; renderStep(currentStep); } };
        playBtn.onclick = () => { if (playInterval) { pauseSteps(); } else { playSteps(); } };
        resetBtn.onclick = () => { pauseSteps(); currentStep = 0; renderStep(currentStep); };
        renderStep(currentStep);
    }

    // Patch showVisualization to use the new AES visualization
    function showVisualization(algorithm, steps) {
        if (algorithm === 'AES' && steps) {
            showAESVisualization(steps);
        } else if (algorithm === 'RSA') {
            visualizeRSA();
            const text = document.getElementById('plaintext') ? document.getElementById('plaintext').value : '';
            const publicKey = document.getElementById('publicKey') ? document.getElementById('publicKey').value : '';
            const privateKey = document.getElementById('privateKey') ? document.getElementById('privateKey').value : '';
            if (text && publicKey && privateKey) {
                visualizeRSAWithSteps(text, publicKey, privateKey);
            }
        } else if (algorithm === 'Caesar Cipher' && steps) {
            visualizeCaesar(steps);
        } else if (algorithm === 'Vigenère Cipher' && steps) {
            showVigenereVisualization(steps, 'encrypt');
        } else if (algorithm === 'Feistel Cipher' && steps) {
            showFeistelVisualization(steps);
        }
    }

    updateAlgorithm(); // Initialize inputs for the default algorithm

    // Educational visualizations
    algorithmDropdown.addEventListener('change', function() {
        const selectedAlgorithm = algorithmDropdown.value;
        if (selectedAlgorithm === 'AES' || selectedAlgorithm === 'RSA') {
            visualizationContainer.innerHTML = ''; // Clear previous visualizations
        }
    });
    function processText(action) {
        const algorithm = algorithmDropdown.value;
        const text = document.getElementById('plaintext') ? document.getElementById('plaintext').value : '';
        const key = document.getElementById('key') ? document.getElementById('key').value : null;
        const shift = document.getElementById('shift') ? document.getElementById('shift').value : null;
        const rounds = document.getElementById('rounds') ? document.getElementById('rounds').value : null;

        let url = '';
        let payload = {};

        if (algorithm === 'Feistel Cipher') {
            url = action === 'encrypt' ? '/api/encrypt' : '/api/decrypt';
            const logicGate = document.getElementById('logic-gate') ? document.getElementById('logic-gate').value : 'XOR';
            // Always use XOR for encryption/decryption, but pass the selected gate for visualization
            if (action === 'encrypt') {
                payload = { plaintext: text, key, rounds: rounds || 4, logicGate: 'XOR', visualGate: logicGate };
            } else {
                payload = { ciphertext: text, key, rounds: rounds || 4, logicGate: 'XOR', visualGate: logicGate };
            }
        } else if (algorithm === 'AES') {
            url = action === 'encrypt' ? '/api/aes/encrypt' : '/api/aes/decrypt';
            if (action === 'encrypt') {
                payload = { plaintext: text, key };
            } else {
                payload = { ciphertext: text, key };
            }
        } else if (algorithm === 'Caesar Cipher') {
            url = action === 'encrypt' ? '/api/caesar/encrypt' : '/api/caesar/decrypt';
            if (action === 'encrypt') {
                payload = { plaintext: text, shift };
            } else {
                payload = { ciphertext: text, shift };
            }
        } else if (algorithm === 'Vigenère Cipher') {
            url = action === 'encrypt' ? '/api/vigenere/encrypt' : '/api/vigenere/decrypt';
            if (action === 'encrypt') {
                payload = { plaintext: text, key };
            } else {
                payload = { ciphertext: text, key };
            }
        } else if (algorithm === 'RC4') {
            url = action === 'encrypt' ? '/api/rc4/encrypt' : '/api/rc4/decrypt';
            if (action === 'encrypt') {
                payload = { plaintext: text, key };
            } else {
                payload = { ciphertext: text, key };
            }
        } else if (algorithm === 'RSA') {
            url = action === 'encrypt' ? '/api/rsa/encrypt' : '/api/rsa/decrypt';
            if (action === 'encrypt') {
                const publicKey = document.getElementById('publicKey') ? document.getElementById('publicKey').value : '';
                payload = { plaintext: text, publicKey };
            } else {
                const privateKey = document.getElementById('privateKey') ? document.getElementById('privateKey').value : '';
                payload = { ciphertext: text, privateKey };
            }
        }

        fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        })
        .then(async response => {
            const contentType = response.headers.get('content-type');
            if (!response.ok) {
                let errorText = await response.text();
                throw new Error('Server error: ' + errorText);
            }
            if (contentType && contentType.includes('application/json')) {
                return response.json();
            } else {
                let text = await response.text();
                throw new Error('Unexpected response: ' + text);
            }
        })
        .then(data => {
            if (data.error) {
                outputDiv.textContent = 'Error: ' + data.error;
            } else if (algorithm === 'RSA' && data.ciphertext) {
                outputDiv.textContent = data.ciphertext;
            } else if (algorithm === 'RSA' && data.plaintext) {
                outputDiv.textContent = data.plaintext;
            } else {
                outputDiv.textContent = data.ciphertext || data.result || data.encryptedText || data.plaintext || 'Success!';
            }
            showVisualization(algorithm, data.steps);
        })
        .catch(err => {
            outputDiv.textContent = 'Request failed: ' + err.message;
        });
    }
});