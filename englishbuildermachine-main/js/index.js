function switchTab(tabId) {
            document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            document.getElementById(tabId).classList.add('active');
            event.currentTarget.classList.add('active');
        }

        function rollDice() {
            const die1 = Math.floor(Math.random() * 6) + 1;
            const die2 = Math.floor(Math.random() * 6) + 1;
            const sum = die1 + die2;

            document.getElementById('d1').innerText = die1;
            document.getElementById('d2').innerText = die2;
            document.getElementById('dSum').innerText = sum;
            
            let ruleText = "";
            if (die1 === die2) {
                ruleText = "⭐ ¡REGLA DE PARES ACTIVADA! Completa 2 casillas.";
            } else if (sum === 7) {
                ruleText = "🎯 ¡REGLA DEL 7! Activa el motor TO BE (+15 pts).";
            } else {
                ruleText = `Tiempo Verbal / Pilar N° ${sum}`;
            }
            
            document.getElementById('specialRule').innerText = ruleText;
            document.getElementById('diceResult').style.display = 'block';
        }