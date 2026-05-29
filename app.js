/* =========================================================================
   APPLICATION LOGIC & DATABASE - AECODE BRANDED (ENGINEERING & CONSTRUCTION)
   ========================================================================= */

// -------------------------------------------------------------------------
// 1. DATA WORKSPACE (HISTORY, QUIZ, SLIDES)
// -------------------------------------------------------------------------

const timelineData = [
    {
        year: "1998",
        title: "PageRank: El Origen Algorítmico",
        description: "Larry Page y Sergey Brin fundan Google revolucionando la web. En lugar de buscar palabras clave exactas, PageRank califica la relevancia de una página web en función de la cantidad y calidad de los enlaces. Es la primera validación masiva de cómo estructurar grafos complejos de interconexión de información.",
        devInsight: "Concepto de autovectores. Equivalente a la distribución de cargas en una red estructural de barras interconectadas.",
        bizInsight: "Demostró que el valor comercial radica en la ordenación y priorización del caos de datos brutos."
    },
    {
        year: "2012",
        title: "Google Cat: Deep Learning a Escala",
        description: "Google X conecta 16,000 núcleos de CPU en una red neuronal que aprende de forma autónoma a identificar gatos procesando millones de videos de YouTube, sin supervisión previa ni etiquetas. Demostró la emergencia de patrones a escala.",
        devInsight: "Redes convolucionales profundas. Es la base que hoy permite a las IAs analizar planos de AutoCAD y PDF para contar materiales automáticamente.",
        bizInsight: "Primer paso hacia la automatización cognitiva. La máquina puede clasificar valor conceptual sin que un humano le enseñe las reglas exactas."
    },
    {
        year: "2014",
        title: "La Compra de DeepMind por Google",
        description: "Google adquiere DeepMind por más de 500 millones de dólares, unificando los esfuerzos científicos en Aprendizaje por Refuerzo Profundo (DRL) para crear agentes autónomos capaces de interactuar y tomar decisiones en entornos complejos.",
        devInsight: "Nacimiento de las redes Q profundas (DQN). Algoritmos capaces de optimizar el control térmico y energético de edificios (BIM Inteligente) en tiempo real.",
        bizInsight: "Movimiento maestro de Google para liderar el talento y la computación cognitiva aplicable a la eficiencia industrial global."
    },
    {
        year: "2016",
        title: "AlphaGo y la Intuición Artificial",
        description: "AlphaGo vence 4-1 al campeón mundial de Go, Lee Sedol. En la partida 2, ejecuta la histórica 'Jugada 37', una colocación creativa nunca antes vista en la historia humana que demostró que el auto-aprendizaje supera las reglas programadas rígidas.",
        devInsight: "Fusión de búsqueda en árboles de Monte Carlo (MCTS) y redes neuronales de política y valor. Inspiró algoritmos de optimización de rutas de cimentación.",
        bizInsight: "Demostración pública de creatividad artificial. Validó que la IA puede diseñar soluciones estructurales que a los humanos no se nos ocurrirían."
    },
    {
        year: "2017",
        title: "Attention Is All You Need (Transformers)",
        description: "Investigadores de Google publican el paper que revolucionó la computación moderna, introduciendo el mecanismo de 'Auto-Atención' (Self-Attention) que procesa datos de forma paralela en lugar de secuencial.",
        devInsight: "Base matemática de todos los modelos GPT, Gemini y Claude de hoy. Permite correlacionar miles de especificaciones técnicas de planos de golpe.",
        bizInsight: "Google liberó esta patente científica en código abierto, lo que desencadenó el actual boom multimillonario de la Inteligencia Artificial Generativa."
    },
    {
        year: "2018",
        title: "BERT: Contexto Bidireccional",
        description: "Google introduce BERT, leyendo oraciones completas de izquierda a derecha y viceversa de manera simultánea. Permite entender el contexto de las palabras en función de su entorno.",
        devInsight: "Modelado de lenguaje enmascarado (MLM). Crucial para el análisis inteligente de pliegos de condiciones y contratos de construcción pesados.",
        bizInsight: "Integración masiva en el motor de búsquedas de Google, elevando la precisión y la relevancia publicitaria global a nuevos niveles."
    },
    {
        year: "2023 - 2026",
        title: "Ecosistema Gemini y Agentes Multimodales",
        description: "Google DeepMind lanza Gemini con una ventana de contexto masiva de millones de tokens y capacidades multimodales nativas integradas directamente en Google Cloud Vertex AI.",
        devInsight: "Ventana de contexto de 2 Millones de tokens. Puedes inyectar toda la documentación técnica de una mega-obra (planos, presupuestos, geotecnia) de golpe.",
        bizInsight: "Transición de la IA conversacional pasiva a Agentes de Acción que ejecutan flujos de trabajo autónomos, revolucionando la productividad en Ingeniería."
    }
];

const quizQuestions = [
    {
        question: "¿Qué innovación introdujo el paper de Google de 2017 'Attention Is All You Need'?",
        options: [
            "Las Redes Neuronales Convolucionales (CNN) para visión por computadora.",
            "La arquitectura Transformer con el mecanismo de Auto-Atención (Self-Attention).",
            "El algoritmo de indexación de páginas web PageRank.",
            "El aprendizaje supervisado por refuerzo profundo."
        ],
        answer: 1,
        explanation: "El paper introdujo la arquitectura Transformer que hoy permite procesar planos y textos en paralelo de forma masiva."
    },
    {
        question: "En términos de arquitectura de IA, ¿cuál es la principal diferencia entre RAG y Fine-Tuning?",
        options: [
            "Fine-Tuning no modifica los pesos del modelo; RAG sí los entrena desde cero.",
            "RAG recupera contexto externo de una base vectorial y la inyecta al prompt; Fine-Tuning ajusta directamente los pesos internos del modelo.",
            "RAG solo funciona con imágenes; Fine-Tuning es exclusivo de procesamiento de texto.",
            "No hay diferencias; son dos nombres comerciales para el mismo proceso de base de datos."
        ],
        answer: 1,
        explanation: "RAG es ideal para inyectar bases de datos de planos, cotizaciones de concreto o manuales de construcción actualizados en tiempo real sin gastar en re-entrenamientos."
    },
    {
        question: "¿Qué ventaja comercial crítica ofrece la ventana de contexto masiva de Gemini (ej. 2M de tokens) para Ingeniería?",
        options: [
            "Permite al usuario hacer preguntas más cortas y concisas.",
            "Permite inyectar bases de código enteras, manuales y videos completos en el prompt, reduciendo costos de infraestructura RAG compleja.",
            "Hace que la IA responda más rápido sin necesidad de GPUs.",
            "Evita por completo el uso de APIs externas de pago."
        ],
        answer: 1,
        explanation: "Puedes meter gigabytes de datos en una sola consulta (planos completos de Revit, normativas de construcción de un país, presupuestos BIM enteros) y obtener análisis correlacionados instantáneos."
    },
    {
        question: "Desde la perspectiva de Costo-Beneficio (ROI) de IA en AECODE, ¿qué estrategia es la más recomendada?",
        options: [
            "Hacer llamadas exclusivamente a los modelos más costosos y masivos para asegurar la calidad.",
            "Integrar un Router de IA que desvíe tareas simples a modelos ultra-baratos (como Gemini Flash) y deje las tareas hipercomplejas para modelos insignia (como Gemini Ultra).",
            "Reemplazar la IA con lógica de bases de datos relacionales tradicionales.",
            "Construir centros de datos locales propios con miles de GPUs sin importar el presupuesto."
        ],
        answer: 1,
        explanation: "Un Router de IA distribuye la carga: las tareas sencillas (como clasificar un correo de obra) van a modelos de bajo costo (Gemini Flash), ahorrando hasta 95% en tokens de infraestructura."
    },
    {
        question: "¿En qué consiste el patrón de diseño ReAct (Reasoning and Acting) en flujos agénticos?",
        options: [
            "Hacer que el usuario reaccione rápidamente antes de que el chatbot cierre la sesión.",
            "Un bucle donde el modelo genera un razonamiento ('Pensamiento'), ejecuta una 'Acción' (llamada a herramienta externa como Python o base vectorial) y analiza la 'Observación' antes de emitir una respuesta.",
            "Una biblioteca de JavaScript exclusiva de Google Cloud para renderizar chats rápidos.",
            "Un modelo de IA que predice las emociones de la audiencia mediante cámara web."
        ],
        answer: 1,
        explanation: "ReAct permite a los agentes razonar qué norma de edificación consultar, ejecutar una consulta a una base de datos vectorial de precios, calcular el volumen estructural y autoevaluar si el resultado es seguro."
    }
];

const presentationData = {
    temas: {
        historia: "La Epopeya de la IA: De los Transformers de Google a la Era Gemini",
        agentes: "Arquitectura de Agentes y Automatización Avanzada en Ingeniería",
        negocios: "Monetizar la IA: Estrategia de Tokens, ROI y Habilidades del Futuro"
    },
    audiencias: {
        developers: {
            label: "Desarrolladores & Arquitectos de Software",
            slides: [
                {
                    num: "Slide 1",
                    title: "La Reinvención del Cómputo: Del Flujo Secuencial a la Auto-Atención",
                    devNotes: "Explica cómo la auto-atención en los Transformers realiza la multiplicación matricial del producto escalar de vectores Q, K y V (Query, Key, Value). Enfatiza la paralelización.",
                    bizNotes: "Explica que este cambio es el motor que abarató el procesamiento de texto a nivel global, desbloqueando el crecimiento de la IA generativa corporativa."
                },
                {
                    num: "Slide 2",
                    title: "Arquitecturas de Inyección de Contexto: RAG vs Fine-Tuning en Producción",
                    devNotes: "Discute la indexación y la distancia coseno. Describe el flujo: Documento -> Chunking -> Vector Embeddings -> Database (Vector Search) -> Context Window.",
                    bizNotes: "Muestra cómo RAG reduce el tiempo de desarrollo de semanas a días, garantizando cero alucinaciones de datos contables o legales críticos."
                },
                {
                    num: "Slide 3",
                    title: "Flujos de Trabajo Agénticos con Patrón ReAct y Function Calling",
                    devNotes: "Describe los esquemas JSON para declarar herramientas al modelo (tools). Detalla el bucle del agente y el control de excepciones de tokens.",
                    bizNotes: "Establece el ROI: pasar de interfaces conversacionales ineficientes a agentes que automatizan procesos completos sin intervención humana."
                }
            ]
        },
        business: {
            label: "Directores de Tecnología (CTOs) & C-Level",
            slides: [
                {
                    num: "Slide 1",
                    title: "El Nuevo Paradigma del ROI en IA: La Economía de los Tokens",
                    devNotes: "Muestra la comparativa de APIs. Explica el mapeo de latencia versus el tamaño del modelo y las tasas de acierto de prompts complejos.",
                    bizNotes: "Enfoque en costo operacional. Utilizar modelos como Gemini Flash reduce el costo por millón de tokens en un 95% para tareas de enrutamiento y análisis rápido."
                },
                {
                    num: "Slide 2",
                    title: "Automatización de Procesos Cognitivos: Agentes sobre RPA Rígidos",
                    devNotes: "Detalla el uso de bucles estructurados en lugar de workflows deterministas. Expón diagramas de flujos dinámicos controlados por LLMs.",
                    bizNotes: "Flexibilidad ante el cambio. Un agente de IA maneja variaciones semánticas que romperían cualquier sistema RPA tradicional, ahorrando cientos de horas en mantenimiento."
                },
                {
                    num: "Slide 3",
                    title: "El Rediseño de Habilidades en Ingeniería: De Codificadores a Directores de Agentes",
                    devNotes: "Argumenta el valor de la abstracción técnica superior: saber diseñar la arquitectura del agente y validar los esquemas de bases de conocimiento vectoriales.",
                    bizNotes: "Preparación corporativa. Los ingenieros que dominan la orquestación de agentes producen 10 veces más código funcional y seguro que quienes programan manualmente."
                }
            ]
        }
    }
};

// -------------------------------------------------------------------------
// 2. STATE MANAGER & ROUTING (SPA)
// -------------------------------------------------------------------------

document.addEventListener("DOMContentLoaded", () => {
    initAILiveOrb();
    initNavigation();
    renderTimeline();
    initMotionEnhancements();
    initSimulators();
    initROICalculator();
    initPresenterStudio();
    initQuiz();
});

function initNavigation() {
    const navItems = document.querySelectorAll(".nav-item");
    const sections = document.querySelectorAll(".app-section");
    
    // Header details elements
    const sectionTag = document.getElementById("header-tag");
    const sectionTitle = document.getElementById("header-title");
    const sectionDesc = document.getElementById("header-desc");

    // Mascot Helper speech text
    const bubbleText = document.getElementById("aecodito-bubble-text");

    const headerContent = {
        timeline: {
            tag: "Historia y Legado",
            title: "La Evolución de la IA & Google",
            desc: "Descubre cómo la investigación científica y los hitos comerciales de Google crearon los cimientos de la Inteligencia Artificial moderna.",
            bubble: "¡Explora la línea del tiempo! Aquí entenderás cómo el paper de Google en 2017 cambió toda la ingeniería del software."
        },
        tech: {
            tag: "Laboratorio de AECODE",
            title: "Simuladores de Ingeniería de IA",
            desc: "Calcula con precisión técnica la diferencia entre inyección vectorial (RAG) y re-entrenamiento (Fine-Tuning), y ejecuta una simulación agéntica interactiva.",
            bubble: "¡Mi laboratorio preferido! Mueve los controles de geotecnia y costos, o presiona el botón para verme resolver un flujo estructural."
        },
        business: {
            tag: "Economía & Negocios en Ingeniería",
            title: "Calculadora Financiera de Cómputo",
            desc: "Analiza el retorno de inversión real que obtienes al diseñar enrutadores de agentes eficientes que reduzcan el costo de las llamadas por API.",
            bubble: "A los inversionistas les encanta esta sección. Demuestra matemáticamente cómo reducir el presupuesto de tokens en más de un 90%."
        },
        presenter: {
            tag: "Estudio del Conferencista",
            title: "Generador de Ponencias de Élite",
            desc: "Genera el guion estructurado de tus conferencias y clases con notas especializadas para capturar el respeto de desarrolladores y gerentes de proyecto.",
            bubble: "Prepárate para dar charlas impecables en AECODE. Selecciona tu público y te redactaré las notas técnicas de inmediato."
        },
        assessment: {
            tag: "Certificación AECODE",
            title: "Evaluación de Habilidades de Vanguardia",
            desc: "Responde el diagnóstico diseñado por AECODE para medir tu dominio en tecnologías de Inteligencia Artificial aplicadas.",
            bubble: "¡Es tu turno de brillar! Realiza mi test de 5 preguntas y te otorgaré tu insignia digital y tu ruta de estudio personalizada."
        }
    };

    navItems.forEach(item => {
        item.addEventListener("click", () => {
            const targetTab = item.getAttribute("data-tab");
            
            // Switch navigation active states
            navItems.forEach(n => n.classList.remove("active"));
            item.classList.add("active");

            // Switch page display
            sections.forEach(s => s.classList.remove("active"));
            document.getElementById(targetTab).classList.add("active");

            // Update Header & Mascot Dialogues with transitions
            if (headerContent[targetTab]) {
                sectionTag.textContent = headerContent[targetTab].tag;
                sectionTitle.textContent = headerContent[targetTab].title;
                sectionDesc.textContent = headerContent[targetTab].desc;
                
                // Update Aecodito's bubble text dynamically!
                if (bubbleText) {
                    bubbleText.style.opacity = "0";
                    setTimeout(() => {
                        bubbleText.textContent = headerContent[targetTab].bubble;
                        bubbleText.style.opacity = "1";
                    }, 200);
                }
            }

            if (targetTab === "tech") {
                updateRagSimulator();
            }

            updateAILiveMood(targetTab);
        });
    });
}

// -------------------------------------------------------------------------
// 3. MÓDULO 1: TIMELINE GENERATOR
// -------------------------------------------------------------------------

function renderTimeline() {
    const container = document.getElementById("timeline-wrapper");
    if (!container) return;

    container.innerHTML = timelineData.map((event, idx) => `
        <div class="timeline-event">
            <div class="timeline-dot"></div>
            <div class="timeline-header">
                <div class="timeline-year">${event.year}</div>
                <h3 class="timeline-title">${event.title}</h3>
            </div>
            <div class="timeline-content">
                <div>
                    <p class="timeline-text">${event.description}</p>
                </div>
                <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                    <div class="timeline-dev-take">
                        <div class="take-label">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/></svg>
                            Ángulo Técnico (Dev)
                        </div>
                        <p class="timeline-text" style="font-size: 0.85rem;">${event.devInsight}</p>
                    </div>
                    <div class="timeline-biz-take">
                        <div class="take-label">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
                            Ángulo Comercial (Biz)
                        </div>
                        <p class="timeline-text" style="font-size: 0.85rem;">${event.bizInsight}</p>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// -------------------------------------------------------------------------
// 4. MÓDULO 2: DEEP TECH SIMULATOR (RAG vs FT & Agentic Construction)
// -------------------------------------------------------------------------

function initSimulators() {
    // Tab Inner Navigation (RAG vs Agentic Visualizer)
    const techTabButtons = document.querySelectorAll(".tech-tab-btn");
    const techPanels = document.querySelectorAll(".tech-panel");

    techTabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            techTabButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const target = btn.getAttribute("data-tech-target");
            techPanels.forEach(p => p.style.display = "none");
            document.getElementById(target).style.display = "block";
        });
    });

    // RAG Slider Listeners
    const sliders = ["sim-cost", "sim-context", "sim-accuracy", "sim-latency"];
    sliders.forEach(sliderId => {
        const slider = document.getElementById(sliderId);
        if (slider) {
            slider.addEventListener("input", (e) => {
                document.getElementById(`${sliderId}-val`).textContent = e.target.value;
                updateRagSimulator();
            });
        }
    });

    // Agentic Run Button
    const runBtn = document.getElementById("btn-run-agent");
    if (runBtn) {
        runBtn.addEventListener("click", runAgenticSimulation);
    }
}

function updateRagSimulator() {
    const cost = parseInt(document.getElementById("sim-cost").value);
    const context = parseInt(document.getElementById("sim-context").value);
    const accuracy = parseInt(document.getElementById("sim-accuracy").value);
    const latency = parseInt(document.getElementById("sim-latency").value);

    let ragScore = Math.round(((10 - cost) * 2.5) + (context * 3.5) + (accuracy * 2) + (latency * 2));
    let ftScore = Math.round((cost * 1.5) + ((10 - context) * 2.5) + (accuracy * 4.5) + ((10 - latency) * 1.5));

    ragScore = Math.max(10, Math.min(100, ragScore));
    ftScore = Math.max(10, Math.min(100, ftScore));

    const ragBar = document.getElementById("bar-rag-score");
    const ftBar = document.getElementById("bar-ft-score");
    const ragPercent = document.getElementById("percent-rag");
    const ftPercent = document.getElementById("percent-ft");

    if (ragBar && ftBar) {
        ragBar.style.width = `${ragScore}%`;
        ftBar.style.width = `${ftScore}%`;
        ragPercent.textContent = `${ragScore}%`;
        ftPercent.textContent = `${ftScore}%`;
    }

    const winnerNameEl = document.getElementById("winner-tech-name");
    const winnerReasonEl = document.getElementById("winner-reason");

    if (ragScore > ftScore) {
        winnerNameEl.textContent = "RAG (Retrieval-Augmented Generation)";
        winnerReasonEl.textContent = "Excelente para almacenar normativas de construcción, catálogos de proveedores en constante cambio y especificaciones de planos PDF. Te permite inyectar información al prompt con costos iniciales muy bajos.";
    } else if (ftScore > ragScore) {
        winnerNameEl.textContent = "Fine-Tuning (Ajuste Fino)";
        winnerReasonEl.textContent = "Ideal para entrenar a un modelo a redactar código estructural complejo, generar hojas de cálculo de cálculo sísmico bajo formatos extremadamente estrictos o comprender planos dwg codificados.";
    } else {
        winnerNameEl.textContent = "Híbrido (RAG + Fine-Tuning)";
        winnerReasonEl.textContent = "Ambas puntuaciones coinciden. La mejor práctica de AECODE: realiza Fine-Tuning a un modelo liviano para enseñarle el lenguaje técnico de ingeniería y compleméntalo con RAG para alimentar datos en tiempo real.";
    }
}

async function runAgenticSimulation() {
    const consoleEl = document.getElementById("console-output");
    const runBtn = document.getElementById("btn-run-agent");
    const nodes = document.querySelectorAll(".agent-node");
    
    if (!consoleEl || !runBtn) return;
    
    consoleEl.innerHTML = "";
    runBtn.disabled = true;
    runBtn.style.opacity = "0.5";
    nodes.forEach(n => n.classList.remove("active"));

    // Completely customized to AECODE engineering & modern construction!
    const logs = [
        { nodeIdx: 0, text: ">> INICIANDO FLUJO AGÉNTICO AECODE EN CONSTRUCCIÓN MODERNA", type: "system", delay: 0 },
        { nodeIdx: 0, text: "[Usuario - Ing. de Obra]: 'Aecodito, analiza el presupuesto BIM de cimentación y evalúa si la dosificación de concreto cumple con las especificaciones del ensayo geotécnico.'", type: "input", delay: 1000 },
        { nodeIdx: 1, text: "[Razonamiento - Aecodito Pensamiento]: El usuario solicita evaluar una dosificación de concreto estructural bajo criterios del estudio geotécnico. Necesito extraer datos del informe de suelo y compararlos con la resistencia requerida por la norma sísmica.", type: "thought", delay: 2200 },
        { nodeIdx: 2, text: "[Acción - Invocando RAG (VectorSearch_DB)]: Buscando 'estudio geotécnico de cimentación tipo de suelo y resistencia a la compresión'...", type: "action", delay: 3500 },
        { nodeIdx: 2, text: "[Observación - Resultado]: Se recuperaron 2 chunks de geotecnia: 'Suelo tipo C arcilloso. Carga admisible q_adm = 2.1 kg/cm². Especificación de concreto para zapatas: f'c = 280 kg/cm².'", type: "system", delay: 4800 },
        { nodeIdx: 1, text: "[Razonamiento - Aecodito Pensamiento]: Con la resistencia especificada (f'c = 280 kg/cm²), debo calcular el volumen de concreto en base al archivo de cubicación BIM y verificar el costo unitario.", type: "thought", delay: 6000 },
        { nodeIdx: 2, text: "[Acción - Invocando Python_Interpreter]: ejecutando cálculo de dosificación sísmica y cubicación: zapatas_vol = 45.5 m³; costo_m3 = $140 USD...", type: "action", delay: 7200 },
        { nodeIdx: 2, text: "[Observación - Resultado]: Costo de concreto estructural calculado: 45.5 * 140 = $6,370 USD.", type: "system", delay: 8500 },
        { nodeIdx: 3, text: "[Reflexión - Autocrítica]: Los datos geotécnicos coinciden con el concreto f'c = 280 kg/cm² y el volumen es correcto. El cálculo del costo es de $6,370 USD. La respuesta es estructuralmente segura y responde con precisión de ingeniería.", type: "reflection", delay: 9600 },
        { nodeIdx: 4, text: "[Resultado Final - Aecodito]: 'El concreto especificado (f\\'c = 280 kg/cm²) cumple con el factor de seguridad sísmica para el suelo arcilloso tipo C. El volumen total cubicado es de 45.5 m³, arrojando un costo total de presupuesto de $6,370 USD. Recomendación: iniciar el vaciado con supervisión del sensor geotécnico.'", type: "system", delay: 11000 }
    ];

    for (let log of logs) {
        await new Promise(resolve => setTimeout(resolve, log.delay - (logs.indexOf(log) > 0 ? logs[logs.indexOf(log) - 1].delay : 0)));
        
        nodes.forEach(n => n.classList.remove("active"));
        if (nodes[log.nodeIdx]) {
            nodes[log.nodeIdx].classList.add("active");
        }

        const p = document.createElement("p");
        p.className = `console-line ${log.type}`;
        p.textContent = log.text;
        consoleEl.appendChild(p);
        consoleEl.scrollTop = consoleEl.scrollHeight;
    }

    runBtn.disabled = false;
    runBtn.style.opacity = "1";
}

// -------------------------------------------------------------------------
// 5. MÓDULO 3: ROI CALCULATOR
// -------------------------------------------------------------------------

function initROICalculator() {
    const inputs = ["roi-queries", "roi-input-tokens", "roi-output-tokens"];
    inputs.forEach(id => {
        const inputEl = document.getElementById(id);
        if (inputEl) {
            inputEl.addEventListener("input", calculateROI);
        }
    });

    calculateROI();
}

function calculateROI() {
    const monthlyQueries = parseFloat(document.getElementById("roi-queries").value) || 0;
    const avgInputTokens = parseFloat(document.getElementById("roi-input-tokens").value) || 0;
    const avgOutputTokens = parseFloat(document.getElementById("roi-output-tokens").value) || 0;

    const ultraInputPrice = 2.50; // $2.50 / M tokens (Gemini Ultra)
    const ultraOutputPrice = 7.50; // $7.50 / M tokens
    const flashInputPrice = 0.075; // $0.075 / M tokens (1.5 Flash is extremely optimized!)
    const flashOutputPrice = 0.30;  // $0.30 / M tokens

    // Scenario A: 100% heavy models
    const ultraInputCost = (monthlyQueries * avgInputTokens / 1000000) * ultraInputPrice;
    const ultraOutputCost = (monthlyQueries * avgOutputTokens / 1000000) * ultraOutputPrice;
    const totalUltraCost = ultraInputCost + ultraOutputCost;

    // Scenario B: AECODE hybrid agentic routing
    const flashQueries = monthlyQueries * 0.90;
    const heavyQueries = monthlyQueries * 0.10;

    const flashInputCost = (flashQueries * avgInputTokens / 1000000) * flashInputPrice;
    const flashOutputCost = (flashQueries * avgOutputTokens / 1000000) * flashOutputPrice;
    const totalFlashCost = flashInputCost + flashOutputCost;

    const heavyInputCost = (heavyQueries * avgInputTokens / 1000000) * ultraInputPrice;
    const heavyOutputCost = (heavyQueries * avgOutputTokens / 1000000) * ultraOutputPrice;
    const totalHeavyCost = heavyInputCost + heavyOutputCost;

    const totalHybridCost = totalFlashCost + totalHeavyCost;
    
    const monthlySavings = totalUltraCost - totalHybridCost;
    const savingsPercentage = totalUltraCost > 0 ? (monthlySavings / totalUltraCost) * 100 : 0;

    const formatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

    document.getElementById("roi-ultra-cost").textContent = formatter.format(totalUltraCost);
    document.getElementById("roi-hybrid-cost").textContent = formatter.format(totalHybridCost);
    document.getElementById("roi-savings").textContent = formatter.format(monthlySavings);
    document.getElementById("roi-savings-percent").textContent = `${savingsPercentage.toFixed(1)}% de reducción de costo`;
}

// -------------------------------------------------------------------------
// 6. MÓDULO 4: PRESENTER STUDIO
// -------------------------------------------------------------------------

function initPresenterStudio() {
    const btnGen = document.getElementById("btn-generate-slides");
    if (btnGen) {
        btnGen.addEventListener("click", generateSlideshow);
    }
}

function generateSlideshow() {
    const temaSelect = document.getElementById("slide-topic").value;
    const audienceSelect = document.getElementById("slide-audience").value;
    const outputContainer = document.getElementById("slides-container");

    if (!outputContainer) return;

    const currentThemeTitle = presentationData.temas[temaSelect];
    const currentAudienceData = presentationData.audiencias[audienceSelect];

    outputContainer.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; flex-wrap: wrap; gap: 1rem;">
            <h3 style="font-size: 1.25rem; font-weight: 700; color: var(--color-secondary);">${currentThemeTitle}</h3>
            <button class="btn-primary" style="padding: 0.5rem 1rem; font-size: 0.85rem;" onclick="copySlidesToClipboard()">
                Copiar Todo al Portapapeles
            </button>
        </div>
        <div class="slides-output">
            ${currentAudienceData.slides.map(slide => `
                <div class="slide-card">
                    <div class="slide-number">${slide.num}</div>
                    <div class="slide-title">${slide.title}</div>
                    <div class="slide-content-grid">
                        <div class="slide-notes-box">
                            <div class="notes-title dev">Notas Técnicas (Dev Talk)</div>
                            <p class="notes-text">${slide.devNotes}</p>
                        </div>
                        <div class="slide-notes-box">
                            <div class="notes-title biz">Notas de Negocios (C-Level Pitch)</div>
                            <p class="notes-text">${slide.bizNotes}</p>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

window.copySlidesToClipboard = function() {
    const cards = document.querySelectorAll(".slide-card");
    let textToCopy = "AECODE PRESENTATION DECK GENERATED BY AECODITO\n=======================================================\n\n";

    cards.forEach(card => {
        const num = card.querySelector(".slide-number").textContent;
        const title = card.querySelector(".slide-title").textContent;
        const devNotes = card.querySelector(".notes-title.dev + p").textContent;
        const bizNotes = card.querySelector(".notes-title.biz + p").textContent;

        textToCopy += `${num}: ${title}\n`;
        textToCopy += `-------------------------------------------------------\n`;
        textToCopy += `[Notas Técnicas - Dev]: ${devNotes}\n`;
        textToCopy += `[Notas de Negocio - Biz]: ${bizNotes}\n\n\n`;
    });

    navigator.clipboard.writeText(textToCopy).then(() => {
        alert("¡Copiado al portapapeles! Listo para pegar en tus diapositivas de AECODE.");
    }).catch(err => {
        console.error("Error al copiar: ", err);
    });
};

// -------------------------------------------------------------------------
// 7. MÓDULO 5: SELF ASSESSMENT & roadmaps (QUIZ)
// -------------------------------------------------------------------------

let currentQuestion = 0;
let userAnswers = [];

function initQuiz() {
    const startBtn = document.getElementById("btn-start-quiz");
    if (startBtn) {
        startBtn.addEventListener("click", () => {
            document.getElementById("quiz-start-screen").style.display = "none";
            document.getElementById("quiz-play-screen").style.display = "block";
            currentQuestion = 0;
            userAnswers = [];
            renderQuestion();
        });
    }

    const resetBtn = document.getElementById("btn-reset-quiz");
    if (resetBtn) {
        resetBtn.addEventListener("click", () => {
            document.getElementById("quiz-result-screen").style.display = "none";
            document.getElementById("quiz-start-screen").style.display = "block";
        });
    }
}

// -------------------------------------------------------------------------
// 8. AILIVEORB - REUSABLE NEURAL CANVAS ENGINE
// -------------------------------------------------------------------------

const AILIVE_MOOD_MAP = {
    timeline: { label: "AILiveOrb - exploring", state: "Explorando", rotation: 0.006, pulse: 0.018, chaos: 0.18, linkAlpha: 0.2 },
    tech: { label: "AILiveOrb - processing", state: "Procesando", rotation: 0.013, pulse: 0.034, chaos: 0.36, linkAlpha: 0.34 },
    business: { label: "AILiveOrb - optimizing", state: "Optimizando", rotation: 0.009, pulse: 0.024, chaos: 0.26, linkAlpha: 0.28 },
    presenter: { label: "AILiveOrb - speaking", state: "Comunicando", rotation: 0.011, pulse: 0.042, chaos: 0.3, linkAlpha: 0.25 },
    assessment: { label: "AILiveOrb - listening", state: "Escuchando", rotation: 0.005, pulse: 0.016, chaos: 0.15, linkAlpha: 0.2 }
};

function initAILiveOrb() {
    const canvas = document.getElementById("ailive-orb");
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.aiLiveOrb = new AILiveOrbCanvas(canvas, { reducedMotion: prefersReducedMotion });
    updateAILiveMood("timeline");
}

function updateAILiveMood(targetTab) {
    const mood = AILIVE_MOOD_MAP[targetTab] || AILIVE_MOOD_MAP.timeline;
    const modeLabel = document.getElementById("ailive-mode-label");
    const liveState = document.getElementById("hero-live-state");

    if (modeLabel) modeLabel.textContent = mood.label;
    if (liveState) liveState.textContent = mood.state;
    if (window.aiLiveOrb) window.aiLiveOrb.setMood(mood);
}

function initMotionEnhancements() {
    document.body.classList.add("motion-ready");

    const revealTargets = document.querySelectorAll(
        ".learning-command-hero, .header-container, .glass-panel, .timeline-event, .metric-card, .agent-node, .slide-card"
    );

    if (!("IntersectionObserver" in window)) {
        revealTargets.forEach((el) => el.classList.add("is-visible"));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });

    revealTargets.forEach((el, index) => {
        el.style.transitionDelay = `${Math.min(index * 28, 220)}ms`;
        observer.observe(el);
    });
}

class AILiveOrbCanvas {
    constructor(canvas, options = {}) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d", { alpha: true });
        this.reducedMotion = Boolean(options.reducedMotion);
        this.mouse = { x: 0, y: 0, active: false };
        this.rotation = { x: 0.18, y: 0, z: 0 };
        this.time = Math.random() * 1000;
        this.mood = AILIVE_MOOD_MAP.timeline;
        this.particles = [];
        this.links = [];
        this.satellites = [];
        this.frameId = null;
        this.pixelRatio = 1;
        this.width = 0;
        this.height = 0;
        this.center = { x: 0, y: 0 };

        if (!this.ctx) return;

        this.handleResize = this.resize.bind(this);
        this.handlePointerMove = this.onPointerMove.bind(this);
        this.handlePointerLeave = this.onPointerLeave.bind(this);

        window.addEventListener("resize", this.handleResize, { passive: true });
        this.canvas.addEventListener("pointermove", this.handlePointerMove, { passive: true });
        this.canvas.addEventListener("pointerleave", this.handlePointerLeave, { passive: true });

        this.resize();
        this.generateNetwork();
        this.animate();
    }

    setMood(mood) {
        this.mood = { ...this.mood, ...mood };
    }

    resize() {
        const rect = this.canvas.getBoundingClientRect();
        const nextWidth = Math.max(rect.width || 360, 240);
        const nextHeight = Math.max(rect.height || rect.width || 360, 240);
        this.pixelRatio = Math.min(window.devicePixelRatio || 1, 1.8);
        this.width = nextWidth;
        this.height = nextHeight;
        this.center = { x: this.width / 2, y: this.height / 2 };
        this.canvas.width = Math.floor(this.width * this.pixelRatio);
        this.canvas.height = Math.floor(this.height * this.pixelRatio);
        this.ctx.setTransform(this.pixelRatio, 0, 0, this.pixelRatio, 0, 0);

        this.generateNetwork();
    }

    generateNetwork() {
        const baseCount = this.width > 460 ? 760 : this.width > 320 ? 520 : 320;
        const count = this.reducedMotion ? Math.floor(baseCount * 0.55) : baseCount;
        const radius = Math.min(this.width, this.height) * 0.31;
        this.radius = radius;
        this.particles = [];

        for (let i = 0; i < count; i += 1) {
            const surfaceBias = Math.random();
            const theta = Math.random() * Math.PI * 2;
            const u = Math.random() * 2 - 1;
            const phi = Math.acos(u);
            const shell = surfaceBias > 0.32 ? 0.82 + Math.random() * 0.28 : Math.cbrt(Math.random()) * 0.78;
            const densityGap = Math.sin(theta * 2.4 + phi * 1.7) * 0.1;
            const r = radius * Math.max(0.26, shell + densityGap);
            const x = Math.sin(phi) * Math.cos(theta) * r;
            const y = Math.sin(phi) * Math.sin(theta) * r * (0.78 + Math.random() * 0.18);
            const z = Math.cos(phi) * r;

            this.particles.push({
                x,
                y,
                z,
                ox: x,
                oy: y,
                oz: z,
                phase: Math.random() * Math.PI * 2,
                speed: 0.35 + Math.random() * 0.95,
                size: 0.85 + Math.random() * 1.95,
                alpha: 0.36 + Math.random() * 0.58,
                orbit: Math.random() > 0.86,
                projected: { x: 0, y: 0, z: 0, scale: 1 }
            });
        }

        this.satellites = Array.from({ length: Math.max(8, Math.floor(count * 0.025)) }, (_, i) => ({
            phase: (i / Math.max(1, count * 0.025)) * Math.PI * 2,
            distance: radius * (1.04 + Math.random() * 0.28),
            size: 1.2 + Math.random() * 1.7,
            speed: 0.32 + Math.random() * 0.28
        }));

        this.links = this.createLinks(count > 600 ? 145 : count > 400 ? 115 : 72);
    }

    createLinks(limit) {
        const candidates = [];
        const step = Math.max(1, Math.floor(this.particles.length / 260));
        const maxDistance = this.radius * 0.27;

        for (let i = 0; i < this.particles.length; i += step) {
            for (let j = i + step; j < this.particles.length; j += step * 4) {
                const a = this.particles[i];
                const b = this.particles[j];
                const dx = a.x - b.x;
                const dy = a.y - b.y;
                const dz = a.z - b.z;
                const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
                if (distance < maxDistance && Math.random() > 0.4) {
                    candidates.push({ a: i, b: j, d: distance, phase: Math.random() * Math.PI * 2 });
                }
            }
        }

        return candidates
            .sort((a, b) => a.d - b.d)
            .slice(0, limit);
    }

    onPointerMove(event) {
        const rect = this.canvas.getBoundingClientRect();
        this.mouse.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        this.mouse.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        this.mouse.active = true;
    }

    onPointerLeave() {
        this.mouse.active = false;
    }

    rotatePoint(point, t) {
        const mouseX = this.mouse.active ? this.mouse.x * 0.18 : 0;
        const mouseY = this.mouse.active ? this.mouse.y * -0.14 : 0;
        const rotY = this.rotation.y + mouseX;
        const rotX = this.rotation.x + mouseY;
        const rotZ = Math.sin(t * 0.12) * 0.08;

        let x = point.x;
        let y = point.y;
        let z = point.z;

        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;

        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);
        const y1 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;

        const cosZ = Math.cos(rotZ);
        const sinZ = Math.sin(rotZ);
        const x2 = x1 * cosZ - y1 * sinZ;
        const y2 = x1 * sinZ + y1 * cosZ;

        const perspective = 620;
        const scale = perspective / (perspective + z2);
        return {
            x: this.center.x + x2 * scale,
            y: this.center.y + y2 * scale,
            z: z2,
            scale
        };
    }

    drawBackgroundPulse(t, pulse) {
        const glowRadius = this.radius * (1.28 + pulse * 2.2);
        const gradient = this.ctx.createRadialGradient(this.center.x, this.center.y, this.radius * 0.12, this.center.x, this.center.y, glowRadius);
        gradient.addColorStop(0, "rgba(108,255,174,0.18)");
        gradient.addColorStop(0.42, "rgba(55,255,139,0.07)");
        gradient.addColorStop(0.78, "rgba(11,140,205,0.045)");
        gradient.addColorStop(1, "rgba(0,0,0,0)");
        this.ctx.fillStyle = gradient;
        this.ctx.beginPath();
        this.ctx.arc(this.center.x, this.center.y, glowRadius, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.save();
        this.ctx.translate(this.center.x, this.center.y);
        this.ctx.rotate(t * 0.08);
        this.ctx.strokeStyle = `rgba(108,255,174,${0.08 + pulse})`;
        this.ctx.lineWidth = 1;
        this.ctx.setLineDash([5, 18]);
        this.ctx.beginPath();
        this.ctx.ellipse(0, 0, this.radius * 1.02, this.radius * 0.58, 0, 0, Math.PI * 2);
        this.ctx.stroke();
        this.ctx.restore();
    }

    drawLinks(t) {
        this.ctx.save();
        this.ctx.lineCap = "round";
        this.links.forEach((link, idx) => {
            const a = this.particles[link.a];
            const b = this.particles[link.b];
            if (!a || !b) return;

            const alphaWave = 0.42 + Math.sin(t * 2.1 + link.phase + idx * 0.08) * 0.32;
            const depth = Math.max(0.18, (a.projected.scale + b.projected.scale) * 0.5);
            const alpha = Math.max(0, this.mood.linkAlpha * alphaWave * depth);

            this.ctx.strokeStyle = `rgba(108,255,174,${alpha})`;
            this.ctx.lineWidth = Math.max(0.35, depth * 0.9);
            this.ctx.beginPath();
            this.ctx.moveTo(a.projected.x, a.projected.y);
            this.ctx.lineTo(b.projected.x, b.projected.y);
            this.ctx.stroke();
        });
        this.ctx.restore();
    }

    drawParticles(t, pulse) {
        this.particles.forEach((particle, index) => {
            const breathe = Math.sin(t * particle.speed + particle.phase) * this.mood.chaos;
            const thought = Math.sin(t * 1.7 + index * 0.13) * this.mood.pulse * this.radius;
            const radial = 1 + pulse + breathe * 0.025;

            particle.x = particle.ox * radial + Math.sin(t * 0.9 + particle.phase) * thought;
            particle.y = particle.oy * radial + Math.cos(t * 0.7 + particle.phase) * thought * 0.8;
            particle.z = particle.oz * radial + Math.sin(t * 1.1 + particle.phase) * thought;

            if (particle.orbit) {
                const orbitAngle = t * 0.28 + particle.phase;
                particle.x += Math.cos(orbitAngle) * this.radius * 0.08;
                particle.z += Math.sin(orbitAngle) * this.radius * 0.08;
            }

            particle.projected = this.rotatePoint(particle, t);

            const scale = particle.projected.scale;
            const alpha = Math.min(1, particle.alpha * (0.52 + scale * 0.62));
            const size = particle.size * scale * (1 + pulse * 3);

            this.ctx.fillStyle = index % 7 === 0
                ? `rgba(184,255,106,${alpha})`
                : `rgba(226,255,239,${alpha})`;
            this.ctx.beginPath();
            this.ctx.arc(particle.projected.x, particle.projected.y, size, 0, Math.PI * 2);
            this.ctx.fill();

            if (index % 19 === 0) {
                this.ctx.strokeStyle = `rgba(108,255,174,${alpha * 0.2})`;
                this.ctx.beginPath();
                this.ctx.arc(particle.projected.x, particle.projected.y, size * 3.4, 0, Math.PI * 2);
                this.ctx.stroke();
            }
        });
    }

    drawSatellites(t) {
        this.satellites.forEach((satellite, index) => {
            const angle = satellite.phase + t * satellite.speed;
            const point = {
                x: Math.cos(angle) * satellite.distance,
                y: Math.sin(angle * 0.74 + index) * satellite.distance * 0.22,
                z: Math.sin(angle) * satellite.distance
            };
            const projected = this.rotatePoint(point, t);
            const alpha = 0.24 + Math.sin(t * 2 + satellite.phase) * 0.14;

            this.ctx.fillStyle = `rgba(108,255,174,${alpha})`;
            this.ctx.beginPath();
            this.ctx.arc(projected.x, projected.y, satellite.size * projected.scale, 0, Math.PI * 2);
            this.ctx.fill();

            this.ctx.strokeStyle = `rgba(108,255,174,${alpha * 0.44})`;
            this.ctx.beginPath();
            this.ctx.arc(projected.x, projected.y, satellite.size * 5 * projected.scale, 0, Math.PI * 2);
            this.ctx.stroke();
        });
    }

    animate() {
        if (!this.ctx) return;

        this.time += this.reducedMotion ? 0.004 : 0.016;
        const t = this.time;
        const pulse = Math.sin(t * this.mood.pulse * 42) * this.mood.pulse + Math.sin(t * 0.41) * 0.012;
        this.rotation.y += this.reducedMotion ? this.mood.rotation * 0.22 : this.mood.rotation;
        this.rotation.x = 0.18 + Math.sin(t * 0.16) * 0.08;

        this.ctx.clearRect(0, 0, this.width, this.height);
        this.drawBackgroundPulse(t, Math.abs(pulse));
        this.drawParticles(t, pulse);
        this.drawLinks(t);
        this.drawSatellites(t);

        this.frameId = window.requestAnimationFrame(() => this.animate());
    }
}

function renderQuestion() {
    if (currentQuestion >= quizQuestions.length) {
        showQuizResults();
        return;
    }

    const q = quizQuestions[currentQuestion];
    const progressText = document.getElementById("quiz-current-num");
    const progressFill = document.getElementById("quiz-progress-fill");
    const questionText = document.getElementById("quiz-question-text");
    const optionsContainer = document.getElementById("quiz-options-container");

    if (!questionText || !optionsContainer) return;

    progressText.textContent = `Pregunta ${currentQuestion + 1} de ${quizQuestions.length}`;
    progressFill.style.width = `${((currentQuestion + 1) / quizQuestions.length) * 100}%`;

    questionText.textContent = q.question;
    optionsContainer.innerHTML = q.options.map((opt, idx) => `
        <button class="quiz-option-btn" onclick="selectQuizOption(${idx})">
            ${opt}
        </button>
    `).join('');
}

window.selectQuizOption = function(selectedIdx) {
    userAnswers.push(selectedIdx);
    currentQuestion++;
    renderQuestion();
};

function showQuizResults() {
    document.getElementById("quiz-play-screen").style.display = "none";
    document.getElementById("quiz-result-screen").style.display = "block";

    let correctCount = 0;
    userAnswers.forEach((ans, idx) => {
        if (ans === quizQuestions[idx].answer) {
            correctCount++;
        }
    });

    const scorePercent = (correctCount / quizQuestions.length) * 100;
    const badgeIconEl = document.getElementById("res-badge-icon");
    const badgeTextEl = document.getElementById("res-badge-text");
    const badgeTitleEl = document.getElementById("res-badge-title");
    const badgeDescEl = document.getElementById("res-badge-desc");
    const roadmapListEl = document.getElementById("res-roadmap-list");

    let badgeIcon, badgeText, badgeTitle, badgeDesc, roadmapItems;

    if (scorePercent === 100) {
        badgeIcon = "🏆";
        badgeText = "NIVEL DEITY / CULTO DE IA";
        badgeTitle = "Master AI Engineer en AECODE";
        badgeDesc = "¡Espectacular! Demuestras un dominio total sobre los Transformers, RAG para ingeniería de construcción, flujos agénticos automatizados y optimización financiera de APIs.";
        roadmapItems = [
            "Lidera consultorías de automatización cognitiva de planos BIM en AECODE.",
            "Despliega agentes autónomos avanzados en Vertex AI conectados a bases vectoriales geotécnicas.",
            "Imparte conferencias sobre la economía de tokens aplicada a presupuestos de construcción pesada."
        ];
    } else if (scorePercent >= 60) {
        badgeIcon = "⚡";
        badgeText = "NIVEL LÍDER / EXPERTO COMERCIAL";
        badgeTitle = "Consultor de IA en Construcción";
        badgeDesc = "Conoces muy bien la teoría de los Transformers, distingues RAG de Fine-Tuning y sabes estructurar un plan de ROI de tokens. Estás listo para guiar a los ingenieros de obra.";
        roadmapItems = [
            "Profundiza en el mecanismo de auto-atención vectorial aplicado al análisis de planos.",
            "Desarrolla flujos simulados más amplios con Aecodito integrando bases de datos de materiales.",
            "Dicta seminarios sobre automatización de presupuestos con IA en tu organización."
        ];
    } else {
        badgeIcon = "🌱";
        badgeText = "NIVEL INICIADO / PRACTICANTE";
        badgeTitle = "Iniciado en IA Estructural";
        badgeDesc = "Has comenzado tu camino con éxito. Identificas los hitos de Google, pero necesitas consolidar las diferencias operativas de RAG y las fórmulas de cálculo de ROI de tokens.";
        roadmapItems = [
            "Revisa el paper 'Attention Is All You Need' de 2017 para comprender la auto-atención.",
            "Practica en la pestaña del Laboratorio moviendo los sliders para entender cuándo conviene RAG.",
            "Utiliza el Creador de Storyboard para estructurar ponencias que refuercen tu aprendizaje."
        ];
    }

    badgeIconEl.textContent = badgeIcon;
    badgeTextEl.textContent = badgeText;
    badgeTitleEl.textContent = badgeTitle;
    badgeDescEl.textContent = badgeDesc;
    
    roadmapListEl.innerHTML = roadmapItems.map(item => `
        <li>${item}</li>
    `).join('');

    // Update the sidebar certificate badge
    const sidebarBadge = document.getElementById("sidebar-user-badge");
    if (sidebarBadge) {
        sidebarBadge.textContent = badgeTitle;
    }
}
