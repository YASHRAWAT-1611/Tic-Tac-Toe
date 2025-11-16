// --- PAGE NAVIGATION ---
        const mainMenu = document.getElementById('main-menu');
        const caseContainers = document.querySelectorAll('.case-container');

        function showMainMenu() {
            mainMenu.style.display = 'block';
            caseContainers.forEach(c => c.style.display = 'none');
        }

        function showCaseFile(caseId) {
            mainMenu.style.display = 'none';
            caseContainers.forEach(c => c.style.display = 'none');
            const container = document.getElementById(`${caseId}-container`);
            container.style.display = 'block';
            
            // Reset to the first tab
            changeTab(caseId, 'case-file');

            // Reset solution feedback and accusation grid
            const feedbackEl = document.getElementById(`${caseId}-solution-feedback`);
            if (feedbackEl) {
                feedbackEl.innerHTML = '';
                feedbackEl.style.opacity = '0';
            }
            const accusationGrid = document.getElementById(`${caseId}-accusation-grid`);
            if (accusationGrid) {
                accusationGrid.style.display = 'grid';
            }
        }

        // --- TAB NAVIGATION ---
        function changeTab(caseId, tabName) {
            const container = document.getElementById(`${caseId}-container`);
            const tabs = container.querySelectorAll('.tab-button');
            const contents = container.querySelectorAll('.tab-content');

            tabs.forEach(tab => tab.classList.remove('active'));
            contents.forEach(content => content.classList.remove('active'));
            
            container.querySelector(`.tab-button[onclick*="'${tabName}'"]`).classList.add('active');
            container.querySelector(`#${caseId}-${tabName}`).classList.add('active');
        }

        // --- SOLVE THE CASE LOGIC ---
        function solveCase(caseId, suspect) {
            const feedbackEl = document.getElementById(`${caseId}-solution-feedback`);
            feedbackEl.className = 'solution-feedback mt-6 p-4 rounded-lg opacity-0'; // Reset classes
            
            let solutions = {
                'case-001': {
                    correct: 'evelyn',
                    story: `<h3 class="font-title text-2xl mb-2">CASE CLOSED: The True Story</h3><p class="mb-3">You've correctly identified <strong>Evelyn Reed</strong>. With her ambition thwarted, she used a custom pin with a needle coated in <strong>Tetrodotoxin</strong>, extracted from one of her exotic office plants. She administered the poison with a pat on the shoulder, and the single <strong>Blue Lotus petal</strong> was a signature of her arrogance.</p>`,
                    incorrect: {
                        julian: "While Julian had motive, there is no evidence placing him at the scene with the rare poison.",
                        clara: "Clara's financial motive was strong, but nothing connects her to the specific means of murder."
                    }
                },
                'case-002': {
                    correct: 'leo',
                    story: `<h3 class="font-title text-2xl mb-2">CASE CLOSED: The True Story</h3><p class="mb-3">You saw through the misdirection and correctly accused <strong>Leo Vance</strong>. Consumed by professional jealousy, he devised a clever plan. Knowing the director had ordered a vintage camera, Leo, a method actor who 'messed with props,' acquired <strong>Potassium Ferricyanide</strong>, a chemical used in old-school photography. He planted a small, dissolvable packet of it in Lena's personal water bottle. The protein bar was a red herring to make it look like an allergic reaction. When Lena drank the water, the chemical reaction created the cyanide that killed her. His 'checking the lighting' was the perfect cover to access her room and tamper with the bottle.</p>`,
                    incorrect: {
                        sarah: "Sarah's insurance policy is highly suspicious, but the method of murder points to specialized knowledge she doesn't possess. The motive was a red herring.",
                        marcus: "Marcus's adoration seems genuine. He provided the prop, but unknowingly. He had no motive to kill his rising star."
                    }
                },
                'case-003': {
                    correct: 'david',
                    story: `<h3 class="font-title text-2xl mb-2">CASE CLOSED: The True Story</h3><p class="mb-3">Excellent deduction, detective. The killer is <strong>David Chen</strong>. Feeling underappreciated and possessing a degree in <strong>Electrical Engineering</strong>, David constructed a diabolical trap. He knew Finch's routine of retrieving a specific book at a specific time each day. He wired the metal stepladder to a high-voltage transformer, triggered by the cheap <strong>kitchen timer</strong>—an object completely out of place in the priceless collection. When the timer hit zero, the ladder became electrified, delivering a fatal shock that caused Finch to fall. The burns, the ozone smell, and David's expertise were the key clues.</p>`,
                    incorrect: {
                        isabelle: "Isabelle had a strong financial motive, but lacked the technical expertise to create such a sophisticated trap.",
                        genevieve: "Genevieve's hatred was public, but she had no access to the locked study to set up the device."
                    }
                }
            };

            const solution = solutions[caseId];
            let feedbackHTML = '';

            if (suspect === solution.correct) {
                feedbackEl.classList.add('bg-green-900/80', 'text-white');
                feedbackHTML = solution.story;
                document.getElementById(`${caseId}-accusation-grid`).style.display = 'none';
            } else {
                feedbackEl.classList.add('bg-red-900/80', 'text-white');
                const reason = solution.incorrect[suspect];
                feedbackHTML = `<h3 class="font-title text-2xl mb-2">COLD CASE - INCORRECT</h3><p>${reason}</p><p class="mt-4">The trail has gone cold. Review the evidence and try again.</p>`;
            }
            
            setTimeout(() => {
                feedbackEl.innerHTML = feedbackHTML;
                feedbackEl.style.opacity = '1';
            }, 100);
        }