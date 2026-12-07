 // FÓRMULAS ESTRUCTURALES DEL TABLERO (Con la posición del TO BE y frecuencia adaptada)
    const masterFormulas = {
        'simple-present': { pos: "S + (FRQ) + V1 (s/es) + OD/OI + MPT", neg: "S + DO NOT / DOESN'T + V1 + OD/OI + MPT", int: "(Wh) + DO / DOES + S + V1 + OD/OI + MPT?" },
        'present-continuous': { pos: "S + AM / IS / ARE + (FRQ) + V1-ing + OD/OI + MPT", neg: "S + AM NOT / ISN'T / AREN'T + V1-ing + OD/OI + MPT", int: "(Wh) + AM / IS / ARE + S + V1-ing + OD/OI + MPT?" },
        'present-perfect': { pos: "S + HAVE / HAS + (FRQ) + V3 + OD/OI + MPT", neg: "S + HAVEN'T / HASN'T + V3 + OD/OI + MPT", int: "(Wh) + HAVE / HAS + S + V3 + OD/OI + MPT?" },
        'present-perfect-cont': { pos: "S + HAVE / HAS + BEEN + V1-ing + OD/OI + MPT", neg: "S + HAVEN'T / HASN'T + BEEN + V1-ing + OD/OI + MPT", int: "(Wh) + HAVE / HAS + S + BEEN + V1-ing + OD/OI + MPT?" },
        'simple-past': { pos: "S + (FRQ) + V2 + OD/OI + MPT", neg: "S + DIDN'T + V1 + OD/OI + MPT", int: "(Wh) + DID + S + V1 + OD/OI + MPT?" },
        'past-continuous': { pos: "S + WAS / WERE + V1-ing + OD/OI + MPT", neg: "S + WASN'T / WEREN'T + V1-ing + OD/OI + MPT", int: "(Wh) + WAS / WERE + S + V1-ing + OD/OI + MPT?" },
        'past-perfect': { pos: "S + HAD + V3 + OD/OI + MPT", neg: "S + HADN'T + V3 + OD/OI + MPT", int: "(Wh) + HAD + S + V3 + OD/OI + MPT?" },
        'past-perfect-cont': { pos: "S + HAD + BEEN + V1-ing + OD/OI + MPT", neg: "S + HADN'T + BEEN + V1-ing + OD/OI + MPT", int: "(Wh) + HAD + S + BEEN + V1-ing + OD/OI + MPT?" },
        'simple-future': { pos: "S + WILL + (FRQ) + V1 + OD/OI + MPT", neg: "S + WON'T + V1 + OD/OI + MPT", int: "(Wh) + WILL + S + V1 + OD/OI + MPT?" },
        'future-continuous': { pos: "S + WILL BE + V1-ing + OD/OI + MPT", neg: "S + WON'T BE + V1-ing + OD/OI + MPT", int: "(Wh) + WILL + S + BE + V1-ing + OD/OI + MPT?" },
        'future-perfect': { pos: "S + WILL HAVE + V3 + OD/OI + MPT", neg: "S + WON'T HAVE + V3 + OD/OI + MPT", int: "(Wh) + WILL + S + HAVE + V3 + OD/OI + MPT?" },
        'future-perfect-cont': { pos: "S + WILL HAVE BEEN + V1-ing + OD/OI + MPT", neg: "S + WON'T HAVE BEEN + V1-ing + OD/OI + MPT", int: "(Wh) + WILL + S + HAVE BEEN + V1-ing + OD/OI + MPT?" },
        'modal-would': { pos: "S + WOULD + V1 + OD/OI + MPT", neg: "S + WOULDN'T + V1 + OD/OI + MPT", int: "(Wh) + WOULD + S + V1 + OD/OI + MPT?" },
        'modal-could': { pos: "S + COULD + V1 + OD/OI + MPT", neg: "S + COULDN'T + V1 + OD/OI + MPT", int: "(Wh) + COULD + S + V1 + OD/OI + MPT?" },
        'modal-should': { pos: "S + SHOULD + V1 + OD/OI + MPT", neg: "S + SHOULDN'T + V1 + OD/OI + MPT", int: "(Wh) + SHOULD + S + V1 + OD/OI + MPT?" },
        'modal-must': { pos: "S + MUST + V1 + OD/OI + MPT", neg: "S + MUSTN'T + V1 + OD/OI + MPT", int: "(Wh) + MUST + S + V1 + OD/OI + MPT?" },
        'state-tobe-identity': { pos: "S + AM / IS / ARE + FRQ + STATE + MPT (¡FRQ después de To Be!)", neg: "S + AM NOT / ISN'T / AREN'T + STATE + MPT", int: "(Wh) + AM / IS / ARE + S + STATE + MPT?" },
        'state-tobe-continuous': { pos: "S + AM / IS / ARE + FRQ + BEING + STATE", neg: "S + AM NOT / ISN'T / AREN'T + BEING + STATE", int: "(Wh) + AM / IS / ARE + S + BEING + STATE?" },
        'state-tobe-participle': { pos: "S + HAVE / HAS + BEEN + STATE + MPT", neg: "S + HAVEN'T / HASN'T + BEEN + STATE + MPT", int: "(Wh) + HAVE / HAS + S + BEEN + STATE + MPT?" },
        'state-tobe-passive': { pos: "S + WILL BE / WAS + V3 + MPT", neg: "S + WON'T BE / WASN'T + V3 + MPT", int: "(Wh) + WILL / WAS + S + BE + V3 + MPT?" }
    };

    const modesData = {
        'simple-present': { use: "Rutinas, hábitos diarios y hechos o verdades universales.", frame: "every day", type: "tense" },
        'simple-past': { use: "Acciones terminadas e históricas en un momento específico del pasado.", frame: "yesterday", type: "tense" },
        'simple-future': { use: "Decisiones espontáneas, promesas o predicciones sobre el futuro.", frame: "tomorrow", type: "tense" },
        'present-continuous': { use: "Acciones ocurriendo justo ahora o planes temporales en desarrollo.", frame: "right now", type: "tense" },
        'past-continuous': { use: "Acciones que estaban en proceso cuando fueron interrumpidas en el pasado.", frame: "while", type: "tense" },
        'future-continuous': { use: "Acciones que estarán en desarrollo en un momento exacto del futuro.", frame: "tomorrow", type: "tense" },
        'present-perfect': { use: "Experiencias de vida o acciones pasadas con impacto en el presente.", frame: "ever", type: "tense" },
        'past-perfect': { use: "La 'acción más antigua' entre dos eventos ocurridos en el pasado.", frame: "before", type: "tense" },
        'future-perfect': { use: "Metas y objetivos que estarán cumplidos antes de una fecha límite.", frame: "by next month", type: "tense" },
        'present-perfect-cont': { use: "Acciones que iniciaron en el pasado y continúan ininterrumpidas hasta hoy.", frame: "for years", type: "tense" },
        'past-perfect-cont': { use: "Procesos continuos en el pasado antes de que ocurriera otro evento.", frame: "before", type: "tense" },
        'future-perfect-cont': { use: "Duración de una actividad continua medida desde un punto futuro.", frame: "by next year", type: "tense" },
        
        'modal-would': { use: "Condicional (-ría): Hipótesis, deseos o situaciones imaginarias.", frame: "if you had time", type: "modal", word: "would" },
        'modal-could': { use: "Posibilidad o habilidad pasada/presente (Podría / Podía).", frame: "tomorrow", type: "modal", word: "could" },
        'modal-should': { use: "Sugerencia o consejo amigable (Deberías).", frame: "today", type: "modal", word: "should" },
        'modal-must': { use: "Obligación estricta, regla o necesidad imperativa (Debes).", frame: "now", type: "modal", word: "must" },
        
        'state-tobe-identity': { use: "Estado o identidad pura (Ser o Estar: am, is, are, was, were).", frame: "today", type: "tobe-state", word: "is" },
        'state-tobe-continuous': { use: "Auxiliar continuo: Soporte para acciones en desarrollo (BE + V-ing).", frame: "right now", type: "tobe-state", word: "is" },
        'state-tobe-participle': { use: "Estado participio: Experiencias de existencia acumulada (Been).", frame: "recently", type: "tobe-state", word: "have been" },
        'state-tobe-passive': { use: "Voz pasiva: El sujeto recibe la acción (Será hecho / Fue hecho).", frame: "tomorrow", type: "tobe-state", word: "will be" }
    };

    const topicLevels = {
        "Level 1: Personal Life": ["01 Family", "02 Friends", "03 Daily Routine", "04 Hobbies", "05 Food & Drinks", "06 Sports & Fitness"],
        "Level 2: School and Work": ["07 School", "08 English Learning", "09 Jobs & Careers", "10 Technology", "11 Communication", "12 Business"],
        "Level 3: Lifestyle": ["13 Health", "14 Travel", "15 Transportation", "16 Shopping", "17 Money & Finances", "18 Entertainment"],
        "Level 4: Society": ["19 Environment", "20 Education", "21 Culture & Traditions", "22 Community", "23 News & Media", "24 Future & Innovation"]
    };

    const verbsList = [
        { name: "be", type: "tobe", v1: "be", v2: "was/were", v3: "been", ing: "being" },
        { name: "have", type: "action", v1: "have", v2: "had", v3: "had", ing: "having" },
        { name: "do", type: "action", v1: "do", v2: "did", v3: "done", ing: "doing" },
        { name: "say", type: "action", v1: "say", v2: "said", v3: "said", ing: "saying" },
        { name: "go", type: "action", v1: "go", v2: "went", v3: "gone", ing: "going" },
        { name: "get", type: "action", v1: "get", v2: "got", v3: "gotten", ing: "getting" },
        { name: "make", type: "action", v1: "make", v2: "made", v3: "made", ing: "making" },
        { name: "know", type: "action", v1: "know", v2: "knew", v3: "known", ing: "knowing" },
        { name: "think", type: "action", v1: "think", v2: "thought", v3: "thought", ing: "thinking" },
        { name: "take", type: "action", v1: "take", v2: "took", v3: "taken", ing: "taking" },
        { name: "see", type: "action", v1: "see", v2: "saw", v3: "seen", ing: "seeing" },
        { name: "come", type: "action", v1: "come", v2: "came", v3: "come", ing: "coming" },
        { name: "find", type: "action", v1: "find", v2: "found", v3: "found", ing: "finding" },
        { name: "give", type: "action", v1: "give", v2: "gave", v3: "given", ing: "giving" },
        { name: "tell", type: "action", v1: "tell", v2: "told", v3: "told", ing: "telling" },
        { name: "become", type: "action", v1: "become", v2: "became", v3: "become", ing: "becoming" },
        { name: "leave", type: "action", v1: "leave", v2: "left", v3: "left", ing: "leaving" },
        { name: "put", type: "action", v1: "put", v2: "put", v3: "put", ing: "putting" },
        { name: "keep", type: "action", v1: "keep", v2: "kept", v3: "kept", ing: "keeping" },
        { name: "let", type: "action", v1: "let", v2: "let", v3: "let", ing: "letting" },
        { name: "begin", type: "action", v1: "begin", v2: "began", v3: "begun", ing: "beginning" },
        { name: "show", type: "action", v1: "show", v2: "showed", v3: "shown", ing: "showing" },
        { name: "hear", type: "action", v1: "hear", v2: "heard", v3: "heard", ing: "hearing" },
        { name: "run", type: "action", v1: "run", v2: "ran", v3: "run", ing: "running" },
        { name: "bring", type: "action", v1: "bring", v2: "brought", v3: "brought", ing: "bringing" },
        { name: "write", type: "action", v1: "write", v2: "wrote", v3: "written", ing: "writing" },
        { name: "sit", type: "action", v1: "sit", v2: "sat", v3: "sat", ing: "sitting" },
        { name: "stand", type: "action", v1: "stand", v2: "stood", v3: "stood", ing: "standing" },
        { name: "lose", type: "action", v1: "lose", v2: "lost", v3: "lost", ing: "losing" },
        { name: "pay", type: "action", v1: "pay", v2: "paid", v3: "paid", ing: "paying" },
        { name: "meet", type: "action", v1: "meet", v2: "met", v3: "met", ing: "meeting" },
        { name: "lead", type: "action", v1: "lead", v2: "led", v3: "led", ing: "leading" },
        { name: "understand", type: "action", v1: "understand", v2: "understood", v3: "understood", ing: "understanding" },
        { name: "speak", type: "action", v1: "speak", v2: "spoke", v3: "spoken", ing: "speaking" },
        { name: "read", type: "action", v1: "read", v2: "read", v3: "read", ing: "reading" },
        { name: "spend", type: "action", v1: "spend", v2: "spent", v3: "spent", ing: "spending" },
        { name: "grow", type: "action", v1: "grow", v2: "grew", v3: "grown", ing: "growing" },
        { name: "win", type: "action", v1: "win", v2: "won", v3: "won", ing: "winning" },
        { name: "buy", type: "action", v1: "buy", v2: "bought", v3: "bought", ing: "buying" },
        { name: "send", type: "action", v1: "send", v2: "sent", v3: "sent", ing: "sending" },
        { name: "build", type: "action", v1: "build", v2: "built", v3: "built", ing: "building" },
        { name: "fall", type: "action", v1: "fall", v2: "fell", v3: "fallen", ing: "falling" },
        { name: "want", type: "action", v1: "want", v2: "wanted", v3: "wanted", ing: "wanting" },
        { name: "look", type: "action", v1: "look", v2: "looked", v3: "looked", ing: "looking" },
        { name: "use", type: "action", v1: "use", v2: "used", v3: "used", ing: "using" },
        { name: "work", type: "action", v1: "work", v2: "worked", v3: "worked", ing: "working" },
        { name: "call", type: "action", v1: "call", v2: "called", v3: "called", ing: "calling" },
        { name: "try", type: "action", v1: "try", v2: "tried", v3: "tried", ing: "trying" },
        { name: "ask", type: "action", v1: "ask", v2: "asked", v3: "asked", ing: "asking" },
        { name: "need", type: "action", v1: "need", v2: "needed", v3: "needed", ing: "needing" }
    ];

    let currentLevel = "Level 1: Personal Life";
    let currentTopic = "01 Family";

    function initApp() {
        const levelContainer = document.getElementById('levelContainer');
        Object.keys(topicLevels).forEach((lvl, idx) => {
            const btn = document.createElement('button');
            btn.className = `pill-btn ${idx === 0 ? 'active' : ''}`;
            btn.textContent = lvl;
            btn.onclick = () => selectLevel(lvl, btn);
            levelContainer.appendChild(btn);
        });

        populateTopics(currentLevel);
        populateVerbs();
        updateEngine();
    }

    function selectLevel(lvl, btnElem) {
        document.querySelectorAll('#levelContainer .pill-btn').forEach(b => b.classList.remove('active'));
        btnElem.classList.add('active');
        currentLevel = lvl;
        populateTopics(lvl);
    }

    function populateTopics(lvl) {
        const topicContainer = document.getElementById('topicContainer');
        topicContainer.innerHTML = '';
        topicLevels[lvl].forEach((top, idx) => {
            const pill = document.createElement('button');
            pill.className = `pill-btn ${idx === 0 ? 'active' : ''}`;
            pill.textContent = top;
            pill.onclick = () => {
                document.querySelectorAll('#topicContainer .pill-btn').forEach(p => p.classList.remove('active'));
                pill.classList.add('active');
                currentTopic = top;
                updateEngine();
            };
            topicContainer.appendChild(pill);
        });
        currentTopic = topicLevels[lvl][0];
        updateEngine();
    }

    function populateVerbs() {
        const verbSelect = document.getElementById('verbSelect');
        verbSelect.innerHTML = '';
        verbsList.forEach(v => {
            const opt = document.createElement('option');
            opt.value = v.name;
            opt.textContent = `${v.name.toUpperCase()} (${v.type === 'tobe' ? 'To Be' : 'Acción'})`;
            verbSelect.appendChild(opt);
        });
    }

    function randomizeVerb() {
        document.getElementById('verbSelect').selectedIndex = Math.floor(Math.random() * verbsList.length);
        updateEngine();
    }

    function randomizeTense() {
        const tenseSelect = document.getElementById('tenseSelect');
        tenseSelect.selectedIndex = Math.floor(Math.random() * tenseSelect.options.length);
        updateEngine();
    }

    function randomizeEverything() {
        const levels = Object.keys(topicLevels);
        const randomLevel = levels[Math.floor(Math.random() * levels.length)];
        document.querySelectorAll('#levelContainer .pill-btn').forEach(btn => {
            if(btn.textContent === randomLevel) selectLevel(randomLevel, btn);
        });
        const topicBtns = document.querySelectorAll('#topicContainer .pill-btn');
        if (topicBtns.length > 0) {
            topicBtns[Math.floor(Math.random() * topicBtns.length)].click();
        }
        randomizeVerb();
        randomizeTense();
    }

    function cleanTopicName(topicRaw) {
        return topicRaw.replace(/^[0-9]+\s*/, '').toLowerCase();
    }

    function generateNaturalQuestion(verbObj, topicRaw, mode) {
        const cleanTopic = cleanTopicName(topicRaw);
        const v1 = verbObj.v1;
        const v3 = verbObj.v3 || `${v1}ed`;
        
        if (mode === 'modal-should') return `Should you ${v1 === 'be' ? 'be with' : v1} your ${cleanTopic} today?`;
        if (mode === 'modal-could') return `Could you ${v1 === 'be' ? 'be with' : v1} your ${cleanTopic} tomorrow?`;
        if (mode === 'modal-must') return `Must you ${v1 === 'be' ? 'be with' : v1} your ${cleanTopic} right now?`;
        if (mode === 'modal-would') return `Would you ${v1 === 'be' ? 'be regarding' : v1} your ${cleanTopic} if you had time?`;

        if (mode === 'state-tobe-identity') return `How are you with your ${cleanTopic} today?`;
        if (mode === 'state-tobe-continuous') return `Why are you being so involved with your ${cleanTopic} right now?`;
        if (mode === 'state-tobe-participle') return `Have you been busy with your ${cleanTopic} recently?`;
        if (mode === 'state-tobe-passive') return `Will your ${cleanTopic} be supported tomorrow?`;

        switch(mode) {
            case 'simple-present': return `Where do you usually ${v1} when you spend time with your ${cleanTopic}?`;
            case 'simple-past': return `Where did you ${v1} when you were with your ${cleanTopic}?`;
            case 'simple-future': return `When will you ${v1} regarding your ${cleanTopic}?`;
            case 'present-continuous': return `Why are you ${verbObj.ing} with your ${cleanTopic} right now?`;
            case 'past-continuous': return `What were you ${verbObj.ing} when you dealt with ${cleanTopic}?`;
            case 'future-continuous': return `Will you be focusing on your ${cleanTopic} tomorrow?`;
            case 'present-perfect': return `Have you ever ${v3} regarding your ${cleanTopic}?`;
            case 'past-perfect': return `Had you ${v3} before you focused on ${cleanTopic}?`;
            case 'future-perfect': return `Will you have ${v3} your ${cleanTopic} by next year?`;
            case 'present-perfect-cont': return `How long have you been ${verbObj.ing} with your ${cleanTopic}?`;
            case 'past-perfect-cont': return `Had you been ${verbObj.ing} about ${cleanTopic} before that happened?`;
            case 'future-perfect-cont': return `Will you have been ${verbObj.ing} regarding ${cleanTopic} for long?`;
            default: return `How do you ${v1} regarding ${cleanTopic}?`;
        }
    }

    function updateEngine() {
        const selectedVerbName = document.getElementById('verbSelect').value;
        const selectedMode = document.getElementById('tenseSelect').value;
        const questionBox = document.getElementById('questionBox');
        const formulaPanel = document.getElementById('formulaPanel');
        const blocksContainer = document.getElementById('blocksContainer');
        const useCard = document.getElementById('useCard');

        const verbObj = verbsList.find(v => v.name === selectedVerbName) || verbsList[0];
        const cleanTopicDisplay = cleanTopicName(currentTopic);
        let generatedQuestion = generateNaturalQuestion(verbObj, currentTopic, selectedMode);

        document.getElementById('lblV1').textContent = verbObj.v1;
        document.getElementById('lblV2').textContent = verbObj.v2;
        document.getElementById('lblV3').textContent = verbObj.v3;
        document.getElementById('lblIng').textContent = verbObj.ing;

        const modeData = modesData[selectedMode] || { use: "Uso general en conversación.", frame: "now", type: "tense" };
        useCard.innerHTML = `📌 <strong>Uso Principal:</strong> ${modeData.use} <br><span style="font-size: 11px; color: #64748b;">⏳ <strong>Marcador sugerido:</strong> ${modeData.frame}</span>`;

        // INYECCIÓN DE FÓRMULAS DEL TABLERO
        const formulaData = masterFormulas[selectedMode] || { pos: "S + AUX + V + C", neg: "S + AUX NOT + V + C", int: "(Wh) + AUX + S + V + C?" };
        formulaPanel.innerHTML = `
            <div class="formula-row">
                <div class="formula-badge f-pos">+</div>
                <div class="formula-text">${formulaData.pos}</div>
            </div>
            <div class="formula-row">
                <div class="formula-badge f-neg">-</div>
                <div class="formula-text">${formulaData.neg}</div>
            </div>
            <div class="formula-row">
                <div class="formula-badge f-int">?</div>
                <div class="formula-text">${formulaData.int}</div>
            </div>
        `;

        let auxText = "—";
        let verbForm = verbObj.v1;
        let verbLabel = "V1 (BASE)";

        if (selectedMode.startsWith('modal-')) {
            auxText = modeData.word; 
            verbForm = verbObj.v1;  
        } else if (selectedMode === 'state-tobe-identity') {
            auxText = "am / is / are"; verbForm = "happy / here"; verbLabel = "STATE";
        } else if (selectedMode === 'state-tobe-continuous') {
            auxText = "is / are"; verbForm = verbObj.ing; verbLabel = "V-ING";
        } else if (selectedMode === 'state-tobe-participle') {
            auxText = "have been"; verbForm = "busy / there"; verbLabel = "STATE";
        } else if (selectedMode === 'state-tobe-passive') {
            auxText = "will be"; verbForm = verbObj.v3; verbLabel = "V3";
        } else {
            if (selectedMode.includes('continuous') && !selectedMode.includes('perfect')) auxText = "am / was";
            else if (selectedMode.includes('present-perfect')) auxText = "have";
            else if (selectedMode.includes('past-perfect')) auxText = "had";
            else if (selectedMode.includes('future-perfect')) auxText = "will have";
            else if (selectedMode.includes('present-perfect-cont')) auxText = "have been";
            else if (selectedMode.includes('past-perfect-cont')) auxText = "had been";
            else if (selectedMode.includes('future-perfect-cont')) auxText = "will have been";
            else if (selectedMode === 'simple-future') auxText = "will";

            if (selectedMode === 'simple-past') { verbForm = verbObj.v2; verbLabel = "V2"; }
            else if (selectedMode.includes('continuous')) { verbForm = verbObj.ing; verbLabel = "V-ING"; }
            else if (selectedMode.includes('perfect') && !selectedMode.includes('cont')) { verbForm = verbObj.v3; verbLabel = "V3"; }
        }

        let blocksHTML = `
            <div class="block-unit b-s">
                <div class="block-header-title"><span class="block-tag">Subject</span></div>
                <button class="center-helper-btn" onclick="openModal('subjectModal')">👤 Subject</button>
                <input type="text" class="block-input" id="inputSubject" value="I">
            </div>
            <div class="block-unit b-aux">
                <div class="block-header-title"><span class="block-tag">Auxiliary</span></div>
                <button class="center-helper-btn" onclick="openModal('auxModal')">⚙️ Aux Engine</button>
                <input type="text" class="block-input" id="inputAux" value="${auxText}">
            </div>
            <div class="block-unit b-frq">
                <div class="block-header-title"><span class="block-tag">Frequency</span></div>
                <button class="center-helper-btn" onclick="openModal('frequencyModal')">🟣 Frequency</button>
                <input type="text" class="block-input" id="inputFrequency" value="usually">
            </div>
            <div class="block-unit b-v">
                <div class="block-header-title"><span class="block-tag">Verb (${verbLabel})</span></div>
                <button class="center-helper-btn" onclick="openModal('verbModal')">⚡ Verb</button>
                <input type="text" class="block-input" id="inputVerb" value="${verbForm}">
            </div>
            <div class="block-unit b-o">
                <div class="block-header-title"><span class="block-tag">Object (OD+OI)</span></div>
                <button class="center-helper-btn" onclick="openModal('osascomModal')">📦 OSASCOM</button>
                <input type="text" class="block-input" id="inputObject" value="my ${cleanTopicDisplay}">
            </div>
            <div class="block-unit b-m">
                <div class="block-header-title"><span class="block-tag">Manner</span></div>
                <button class="center-helper-btn" onclick="openModal('mannerModal')">🚴 Manny Bike</button>
                <input type="text" class="block-input" id="inputManner" value="quickly">
            </div>
            <div class="block-unit b-p">
                <div class="block-header-title"><span class="block-tag">Place</span></div>
                <button class="center-helper-btn" onclick="openModal('placeModal')">🧭 Pirrys</button>
                <input type="text" class="block-input" id="inputPlace" value="at home">
            </div>
            <div class="block-unit b-t">
                <div class="block-header-title"><span class="block-tag">Time</span></div>
                <button class="center-helper-btn" onclick="openModal('timeModal')">⏳ Timmy Time</button>
                <input type="text" class="block-input" id="inputTime" value="${modeData.frame}">
            </div>
            <div class="block-unit b-why">
                <div class="block-header-title"><span class="block-tag">Reason</span></div>
                <button class="center-helper-btn" onclick="openModal('reasonModal')">💡 Reason</button>
                <input type="text" class="block-input" id="inputReason" placeholder="because...">
            </div>
            <div class="block-unit b-bridge">
                <div class="block-header-title"><span class="block-tag">Bridge</span></div>
                <button class="center-helper-btn" onclick="openModal('bridgeModal')">🌉 Bridge</button>
                <input type="text" class="block-input" id="inputBridge" value="and then...">
            </div>
        `;

        blocksContainer.innerHTML = blocksHTML;
        questionBox.textContent = `"${generatedQuestion}"`;
    }

    function openModal(modalId) {
        document.getElementById(modalId).style.display = 'flex';
        if(modalId === 'osascomModal') buildObjectPhrase();
    }

    function closeModal(modalId) {
        document.getElementById(modalId).style.display = 'none';
    }

    function selectSubject(val) { document.getElementById('inputSubject').value = val; closeModal('subjectModal'); }
    function selectAux(val) { document.getElementById('inputAux').value = val; closeModal('auxModal'); }
    function selectFrequency(val) { document.getElementById('inputFrequency').value = val; closeModal('frequencyModal'); }
    function selectVerbForm(val) { document.getElementById('inputVerb').value = val; closeModal('verbModal'); }

    function buildObjectPhrase() {
        const odParts = [
            document.getElementById('o_opinion').value,
            document.getElementById('o_size').value,
            document.getElementById('o_age').value,
            document.getElementById('o_shape').value,
            document.getElementById('o_color').value,
            document.getElementById('o_origin').value,
            document.getElementById('o_material').value,
            document.getElementById('o_noun').value
        ].filter(p => p.trim() !== "");

        const od = odParts.join(" ");
        const prep = document.getElementById('oi_prep').value;
        const target = document.getElementById('oi_target').value;
        let oi = "";

        if(prep && target) {
            oi = `${prep} ${target}`;
        }

        const fullPhrase = [od, oi].filter(p => p.trim() !== "").join(" ");
        document.getElementById('osascomResult').textContent = fullPhrase || "Selecciona los componentes...";
    }

    function applyObject() {
        const phrase = document.getElementById('osascomResult').textContent;
        if(phrase && phrase !== "Selecciona los componentes...") {
            document.getElementById('inputObject').value = phrase;
        }
        closeModal('osascomModal');
    }

    function selectManner(val) { document.getElementById('inputManner').value = val; closeModal('mannerModal'); }
    function selectPlace(val) { document.getElementById('inputPlace').value = val; closeModal('placeModal'); }
    function selectTime(val) { document.getElementById('inputTime').value = val; closeModal('timeModal'); }
    function selectReason(val) { document.getElementById('inputReason').value = val; closeModal('reasonModal'); }
    function selectBridge(val) { document.getElementById('inputBridge').value = val; closeModal('bridgeModal'); }

    document.addEventListener('DOMContentLoaded', initApp);