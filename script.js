// Dados do Quiz
const quizData = [
    {
        question: "Qual mosquito transmite a dengue?",
        options: [
            { text: "Aedes aegypti", correct: true },
            { text: "Culex quinquefasciatus", correct: false },
            { text: "Anopheles darlingi", correct: false },
            { text: "Simulium damnosum", correct: false }
        ]
    },
    {
        question: "Quanto tempo os sintomas de dengue aparecem após a infecção?",
        options: [
            { text: "24 horas", correct: false },
            { text: "3 a 14 dias", correct: true },
            { text: "1 a 2 meses", correct: false },
            { text: "Imediatamente", correct: false }
        ]
    },
    {
        question: "Qual é um sintoma comum da dengue?",
        options: [
            { text: "Tosse constante", correct: false },
            { text: "Febre alta", correct: true },
            { text: "Perda de visão", correct: false },
            { text: "Fraqueza muscular permanente", correct: false }
        ]
    },
    {
        question: "Como prevenir a dengue?",
        options: [
            { text: "Usando antibióticos", correct: false },
            { text: "Tomando vitaminas", correct: false },
            { text: "Evitando água parada e usando repelente", correct: true },
            { text: "Comendo mais frutas", correct: false }
        ]
    },
    {
        question: "Quantas vezes é possível pegar dengue?",
        options: [
            { text: "Apenas uma vez", correct: false },
            { text: "Até 4 vezes (há 4 sorotipos diferentes)", correct: true },
            { text: "Infinitas vezes", correct: false },
            { text: "Nenhuma se tomar vacina", correct: false }
        ]
    },
    {
        question: "Onde o Aedes aegypti costuma depositar ovos?",
        options: [
            { text: "Em recipientes com água parada", correct: true },
            { text: "Em árvores", correct: false },
            { text: "No solo seco", correct: false },
            { text: "Dentro de casa em móveis", correct: false }
        ]
    },
    {
        question: "Qual é um sinal de alarme da dengue grave?",
        options: [
            { text: "Dor de cabeça leve", correct: false },
            { text: "Sangramentos e queda da pressão", correct: true },
            { text: "Aumento do apetite", correct: false },
            { text: "Melhora repentina da febre", correct: false }
        ]
    },
    {
        question: "Qual medida comunitária ajuda a prevenir a dengue?",
        options: [
            { text: "Eliminar criadouros de mosquitos", correct: true },
            { text: "Tomar antibióticos preventivamente", correct: false },
            { text: "Plantar mais árvores", correct: false },
            { text: "Lavar as mãos frequentemente", correct: false }
        ]
    },
    {
        question: "Quando o Aedes aegypti é mais ativo?",
        options: [
            { text: "Durante o dia (manhã e fim da tarde)", correct: true },
            { text: "Durante a noite (madrugada)", correct: false },
            { text: "Somente ao meio-dia", correct: false },
            { text: "Em qualquer horário, igual atividade", correct: false }
        ]
    },
    {
        question: "O que fazer com pneus velhos para evitar dengue?",
        options: [
            { text: "Descartar corretamente ou deixar coberto", correct: true },
            { text: "Deixar ao ar livre para secar", correct: false },
            { text: "Encher com água para reciclar", correct: false },
            { text: "Enterrar sem proteção", correct: false }
        ]
    }
];

// Estado do Quiz
let currentQuestion = 0;
let score = 0;
let answers = [];
let answered = false;
let carouselInterval = null;

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    showCarousel();
});

// CARROSSEL
function nextSlide() {
    const slides = document.querySelectorAll('.slide');
    currentSlide((Array.from(slides).findIndex(s => s.classList.contains('active')) + 1) % slides.length);
    resetCarouselTimer();
}

function prevSlide() {
    const slides = document.querySelectorAll('.slide');
    let current = Array.from(slides).findIndex(s => s.classList.contains('active'));
    currentSlide(current === 0 ? slides.length - 1 : current - 1);
    resetCarouselTimer();
}

function currentSlide(index) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    slides[index].classList.add('active');
    dots[index].classList.add('active');
}

function startCarouselAutoPlay() {
    carouselInterval = setInterval(() => {
        nextSlide();
    }, 5000); // Muda a cada 5 segundos
}

function stopCarouselAutoPlay() {
    clearInterval(carouselInterval);
}

function resetCarouselTimer() {
    stopCarouselAutoPlay();
    startCarouselAutoPlay();
}

// QUIZ
function startQuiz() {
    stopCarouselAutoPlay();
    document.getElementById('carousel').classList.add('hidden');
    document.getElementById('quiz').classList.remove('hidden');
    currentQuestion = 0;
    score = 0;
    answers = new Array(quizData.length).fill(null);
    answered = false;
    showQuestion();
}

function showQuestion() {
    const question = quizData[currentQuestion];
    document.getElementById('question').textContent = question.question;
    
    const optionsContainer = document.getElementById('options');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option';
        
        // Adicionar letra (A, B, C, D) antes do texto
        const letras = ['A', 'B', 'C', 'D'];
        button.textContent = `${letras[index]}. ${option.text}`;
        
        button.onclick = () => selectOption(index);
        optionsContainer.appendChild(button);
        
        // Mostrar estado anterior se já foi respondida
        if (answers[currentQuestion] === index) {
            button.classList.add('selected');
            if (answered) {
                if (option.correct) {
                    button.classList.add('correct');
                } else {
                    button.classList.add('incorrect');
                }
            }
        }
        
        if (answered) {
            button.disabled = true;
            if (option.correct) {
                button.classList.add('correct');
            }
        }
    });
    
    // Se já foi respondida, mostra o feedback
    if (answered && answers[currentQuestion] !== null) {
        // Remover feedback anterior se existir
        const feedbackAntigo = optionsContainer.parentNode.querySelector('.feedback-message');
        if (feedbackAntigo) {
            feedbackAntigo.remove();
        }
        
        const feedback = document.createElement('div');
        feedback.className = 'feedback-message';
        const isCorrect = question.options[answers[currentQuestion]].correct;
        
        if (isCorrect) {
            feedback.textContent = '✅ Correto!';
            feedback.style.color = '#4caf50';
            feedback.style.backgroundColor = '#e8f5e9';
        } else {
            const correctAnswer = question.options.find(o => o.correct).text;
            feedback.textContent = `❌ Errado! A resposta correta é: "${correctAnswer}"`;
            feedback.style.color = '#f44336';
            feedback.style.backgroundColor = '#ffebee';
        }
        
        feedback.style.marginTop = '20px';
        feedback.style.padding = '15px';
        feedback.style.borderRadius = '8px';
        feedback.style.fontWeight = 'bold';
        feedback.style.fontSize = '16px';
        optionsContainer.parentNode.insertBefore(feedback, optionsContainer.nextSibling);
    }
    
    updateProgress();
    updateNavButtons();
}

function selectOption(index) {
    if (answered) return; // Impedir múltiplas respostas
    
    answers[currentQuestion] = index;
    answered = true;
    
    // Contar score imediatamente
    if (quizData[currentQuestion].options[index].correct) {
        score++;
    }
    
    showQuestion();
}

function updateProgress() {
    const progress = ((currentQuestion + 1) / quizData.length) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
    document.getElementById('questionNumber').textContent = `Pergunta ${currentQuestion + 1} de ${quizData.length}`;
}

function updateNavButtons() {
    document.getElementById('prevBtn').disabled = currentQuestion === 0 || answered;
    const nextBtn = document.getElementById('nextBtn');
    nextBtn.disabled = !answered;
    nextBtn.textContent = currentQuestion === quizData.length - 1 ? 'Finalizar' : 'Próxima →';
}

function nextQuestion() {
    if (currentQuestion < quizData.length - 1) {
        currentQuestion++;
        answered = false;
        showQuestion();
    } else {
        showResults();
    }
}

function previousQuestion() {
    if (currentQuestion > 0 && !answered) {
        currentQuestion--;
        answered = answers[currentQuestion] !== null;
        showQuestion();
    }
}

function showResults() {
    document.getElementById('quiz').classList.add('hidden');
    document.getElementById('results').classList.remove('hidden');
    
    const percentage = Math.round((score / quizData.length) * 100);
    document.getElementById('score').textContent = `${percentage}%`;
    
    let message = '';
    if (percentage === 100) {
        message = "🎉 Parabéns! Você é um especialista em dengue!";
    } else if (percentage >= 80) {
        message = "👏 Ótimo desempenho! Você conhece bem sobre dengue.";
    } else if (percentage >= 60) {
        message = "✅ Bom trabalho! Você tem um conhecimento razoável sobre dengue.";
    } else if (percentage >= 40) {
        message = "📚 Continue aprendendo! Há ainda muito a descobrir sobre dengue.";
    } else {
        message = "💪 Não desista! Leia mais sobre dengue e tente novamente.";
    }
    
    document.getElementById('resultMessage').textContent = `Você acertou ${score} de ${quizData.length} perguntas!\n${message}`;
    
    // Gerar QR Code dinamicamente
    generateQRCode();
}

function restartQuiz() {
    document.getElementById('results').classList.add('hidden');
    document.getElementById('carousel').classList.remove('hidden');
    currentQuestion = 0;
    score = 0;
    answers = new Array(quizData.length).fill(null);
    answered = false;
    startCarouselAutoPlay();
}

function showCarousel() {
    document.getElementById('carousel').classList.remove('hidden');
    document.getElementById('quiz').classList.add('hidden');
    document.getElementById('results').classList.add('hidden');
    startCarouselAutoPlay();
}

// COMPARTILHAMENTO E REFERÊNCIAS
function generateQRCode() {
    const qrContainer = document.getElementById('qr-code-container');
    
    // Limpar container anterior
    qrContainer.innerHTML = '';
    
    // Gerar QR code com a URL do quiz + parâmetros de resultado
    const percentage = Math.round((score / quizData.length) * 100);
    const baseUrl = window.location.origin + window.location.pathname;
    const shareUrl = `${baseUrl}?score=${score}&total=${quizData.length}&percentage=${percentage}`;
    
    new QRCode(qrContainer, {
        text: shareUrl,
        width: 250,
        height: 250,
        colorDark: '#1a237e',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.H
    });
}

function getScoreMessage() {
    const percentage = Math.round((score / quizData.length) * 100);
    return `Eu acertei ${score} de ${quizData.length} perguntas (${percentage}%) no Quiz sobre Dengue! 🦟\n\nTeste seus conhecimentos e saiba mais sobre prevenção da dengue!`;
}

function shareWhatsApp() {
    const message = encodeURIComponent(getScoreMessage() + '\n\nAcesse: [seu-url-aqui]');
    const url = `https://wa.me/?text=${message}`;
    window.open(url, '_blank');
}

function shareFacebook() {
    const url = 'https://www.facebook.com/sharer/sharer.php?u=[seu-url-aqui]';
    window.open(url, '_blank', 'width=600,height=400');
}

function toggleReferences() {
    const modal = document.getElementById('references-modal');
    modal.classList.toggle('hidden');
}

function openDengueSites() {
    const sites = [
        'https://www.gov.br/saude/pt-br/assuntos/dengue',
        'https://www.who.int/health-topics/dengue-and-severe-dengue',
        'https://www.fiocruz.br',
        'https://www.saude.rj.gov.br/',
        'https://www.cdc.gov/dengue/index.html'
    ];

    sites.forEach(site => {
        window.open(site, '_blank');
    });
}

// Fechar modal ao clicar fora
window.onclick = function(event) {
    const modal = document.getElementById('references-modal');
    if (event.target === modal) {
        modal.classList.add('hidden');
    }
}
