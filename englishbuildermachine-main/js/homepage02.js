 // Datos y estado de los 10 módulos gramaticales
        const modulesData = {
            questions: { code: 'PIRRY\'S', name: 'Questions', text: 'Why', bgClass: 'mod-pirry', active: false },
            subject: { code: 'S', name: 'Subject', text: 'She', bgClass: 'mod-s', active: true },
            aux: { code: 'AUX', name: 'Helper', text: 'can', bgClass: 'mod-aux', active: true },
            frq: { code: 'FRQ', name: 'Frequency', text: 'always', bgClass: 'mod-frq', active: true },
            verb: { code: 'V', name: 'Verb', text: 'speak', bgClass: 'mod-v', active: true },
            object: { code: 'OD/ID', name: 'Object', text: 'English', bgClass: 'mod-obj', active: true },
            descriptors: { code: 'OSASCOM', name: 'Descriptors', text: 'fluently', bgClass: 'mod-desc', active: true },
            time: { code: 'TIMMY', name: 'Time', text: 'every day', bgClass: 'mod-time', active: true },
            purpose: { code: 'WHY?', name: 'Purpose', text: 'to connect with people', bgClass: 'mod-why', active: false },
            bridge: { code: 'BRIDGE', name: 'Connector', text: 'and', bgClass: 'mod-bridge', active: false }
        };

        // Orden estándar para ensamblar la oración
        const renderOrder = ['questions', 'subject', 'aux', 'frq', 'verb', 'object', 'descriptors', 'time', 'purpose', 'bridge'];

        // Función para activar / desactivar bloques
        function toggleBlock(key) {
            if (modulesData[key]) {
                modulesData[key].active = !modulesData[key].active;
                updateBuilderUI();
            }
        }

        // Renderizar interfaz del creador
        function updateBuilderUI() {
            const container = document.getElementById('activeBlocksContainer');
            container.innerHTML = '';
            let activeWords = [];

            renderOrder.forEach(key => {
                const item = modulesData[key];
                if (item.active) {
                    activeWords.push(item.text);

                    // Crear bloque visual activo
                    const block = document.createElement('div');
                    block.className = `active-word-block ${item.bgClass}`;
                    block.innerHTML = `
                        <span class="block-type">${item.code} (${item.name})</span>
                        <span>${item.text}</span>
                    `;
                    container.appendChild(block);
                }
            });

            // Actualizar texto compilado
            const outputText = document.getElementById('assembledText');
            if (activeWords.length > 0) {
                outputText.innerText = `"${activeWords.join(' ')}."`;
            } else {
                outputText.innerText = '"[Haz clic en los módulos superiores para construir la oración]"';
            }
        }

        // Pronunciación mediante API de voz del navegador
        function readSentence() {
            const text = document.getElementById('assembledText').innerText.replace(/"/g, '');
            if ('speechSynthesis' in window && text) {
                const utterance = new SpeechSynthesisUtterance(text);
                utterance.lang = 'en-US';
                window.speechSynthesis.speak(utterance);
            }
        }

        // Inicializar interfaz al cargar la página
        window.onload = function() {
            updateBuilderUI();
        };