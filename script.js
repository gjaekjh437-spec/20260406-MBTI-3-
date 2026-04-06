// 캐릭터 데이터 (10명)
const characters = {
    'ISTJ': {
        name: '김독자',
        description: '책을 통해 세상을 이해하려는 성실한 성격. 계획적이고 책임감이 강하며, 체계적으로 일을 처리합니다.',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop'
    },
    'ISFJ': {
        name: '유중혁',
        description: '따뜻한 마음과 깊은 배려심을 가진 캐릭터. 주변 사람들을 소중히 여기고 항상 도움을 주려고 노력합니다.',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop'
    },
    'INFJ': {
        name: '유상아',
        description: '직관력이 뛰어나고 창의적인 사고를 가진 여성. 사람들과의 깊은 관계를 추구합니다.',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop'
    },
    'INTJ': {
        name: '이현성',
        description: '매우 지능적이고 독립적인 성격. 전략적 사고와 뛰어난 판단력으로 목표를 달성합니다.',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop'
    },
    'ISTP': {
        name: '정희원',
        description: '논리적이고 실용적인 문제 해결사. 현실적이며 도전정신이 강합니다.',
        image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=500&fit=crop'
    },
    'ISFP': {
        name: '한명호',
        description: '감정이 풍부하고 예술적 감각이 있는 따뜻한 영혼. 현재 순간을 소중히 여깁니다.',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop'
    },
    'INFP': {
        name: '이지혜',
        description: '이상주의자로 깊은 감정과 내면의 가치관을 중시합니다. 창의적이고 개방적입니다.',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop'
    },
    'INTP': {
        name: '이길영',
        description: '분석력이 뛰어나고 지적 호기심이 강한 천재형. 논리적 사고의 소유자입니다.',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop'
    },
    'ESTP': {
        name: '신유승',
        description: '활동적이고 모험을 즐기는 에너지 넘치는 성격. 위험을 두려워하지 않습니다.',
        image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=500&fit=crop'
    },
    'ESFJ': {
        name: '이설화',
        description: '외향적이고 사교성이 뛰어나며 남을 돕는 것을 좋아합니다. 따뜻한 리더십을 발휘합니다.',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop'
    }
};

// 질문 데이터
const questions = [
    {
        question: "새로운 환경에 처했을 때, 당신은?",
        options: [
            "먼저 주변을 관찰하고 체계를 파악한다",
            "직관으로 상황을 빠르게 이해한다",
            "사람들과 상호작용하며 배운다"
        ],
        types: ["I", "N", "E"]
    },
    {
        question: "결정을 할 때 주로 따르는 것은?",
        options: [
            "논리적 분석과 객관적 사실",
            "직감과 개인의 가치관",
            "주변 사람들의 의견과 감정"
        ],
        types: ["T", "F", "F"]
    },
    {
        question: "일을 진행할 때 당신의 스타일은?",
        options: [
            "계획을 세워 체계적으로 진행한다",
            "필요에 따라 유연하게 대응한다",
            "마감 직전에 집중력을 발휘한다"
        ],
        types: ["J", "P", "P"]
    },
    {
        question: "에너지를 얻는 방식은?",
        options: [
            "혼자만의 시간에서 충전한다",
            "새로운 경험과 변화에서 얻는다",
            "사람들과의 상호작용에서 얻는다"
        ],
        types: ["I", "N", "E"]
    },
    {
        question: "실수했을 때 당신은?",
        options: [
            "원인을 철저히 분석하고 개선한다",
            "감정적으로 자책한다",
            "상황을 빨리 넘어가려 한다"
        ],
        types: ["T", "F", "P"]
    },
    {
        question: "미래에 대해 생각할 때?",
        options: [
            "현재에 집중하며 필요할 때 대비한다",
            "가능성과 기회를 적극 탐색한다",
            "계획과 목표를 명확히 설정한다"
        ],
        types: ["P", "N", "J"]
    },
    {
        question: "팀 프로젝트에서 당신의 역할은?",
        options: [
            "규칙을 정하고 체계적으로 진행한다",
            "창의적인 아이디어를 제시한다",
            "분위기를 주도하며 모두를 이끈다"
        ],
        types: ["J", "N", "E"]
    },
    {
        question: "스트레스를 받을 때?",
        options: [
            "혼자 생각하며 정리한다",
            "친구들과 대화하며 풀어낸다",
            "활동적으로 움직이며 풀어낸다"
        ],
        types: ["I", "E", "E"]
    },
    {
        question: "당신의 강점은?",
        options: [
            "신뢰할 수 있고 책임감 있다",
            "상황을 창의적으로 본다",
            "즉각적이고 대담하다"
        ],
        types: ["J", "N", "E"]
    },
    {
        question: "삶의 우선순위는?",
        options: [
            "안정성과 체계성",
            "자아 실현과 의미 있는 일",
            "즐거움과 새로운 경험"
        ],
        types: ["J", "F", "P"]
    }
];

// 상태 관리
let currentQuestion = 0;
let scores = { I: 0, E: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
let selectedAnswer = null;

// DOM 요소들
const mainScreen = document.getElementById('mainScreen');
const quizScreen = document.getElementById('quizScreen');
const resultScreen = document.getElementById('resultScreen');

const startBtn = document.getElementById('startBtn');
const nextBtn = document.getElementById('nextBtn');
const restartBtn = document.getElementById('restartBtn');
const shareBtn = document.getElementById('shareBtn');

const questionText = document.getElementById('questionText');
const optionBoxes = [
    document.getElementById('option0'),
    document.getElementById('option1'),
    document.getElementById('option2')
];

const progressFill = document.getElementById('progressFill');
const currentQuestionText = document.getElementById('currentQuestion');

// 이벤트 리스너
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);
shareBtn.addEventListener('click', shareResult);

// 라디오 버튼 변경 감지
document.querySelectorAll('.option-input').forEach((radio) => {
    radio.addEventListener('change', () => {
        selectedAnswer = parseInt(radio.value);
        nextBtn.disabled = false;
    });
});

// 퀴즈 시작
function startQuiz() {
    currentQuestion = 0;
    scores = { I: 0, E: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    selectedAnswer = null;
    
    switchScreen(mainScreen, quizScreen);
    loadQuestion();
}

// 화면 전환 함수
function switchScreen(fromScreen, toScreen) {
    fromScreen.classList.remove('active');
    setTimeout(() => {
        toScreen.classList.add('active');
    }, 50);
}

// 질문 로드
function loadQuestion() {
    const question = questions[currentQuestion];
    questionText.textContent = question.question;
    
    optionBoxes.forEach((box, index) => {
        box.textContent = question.options[index];
    });
    
    currentQuestionText.textContent = currentQuestion + 1;
    updateProgressBar();
    
    // 라디오 버튼 초기화
    document.querySelectorAll('.option-input').forEach(radio => {
        radio.checked = false;
    });
    selectedAnswer = null;
    nextBtn.disabled = true;
}

// 진행 바 업데이트
function updateProgressBar() {
    const progress = ((currentQuestion) / questions.length) * 100;
    progressFill.style.width = progress + '%';
}

// 다음 질문
function nextQuestion() {
    if (selectedAnswer === null) return;
    
    const question = questions[currentQuestion];
    const selectedType = question.types[selectedAnswer];
    
    // MBTI 타입 추정 (I/E, S/N, T/F, J/P 중 선택)
    // 더 정확한 MBTI를 위해 반대 타입도 추적
    if (selectedType === 'I') scores.I++;
    else if (selectedType === 'E') scores.E++;
    else if (selectedType === 'S') scores.S++;
    else if (selectedType === 'N') scores.N++;
    else if (selectedType === 'T') scores.T++;
    else if (selectedType === 'F') scores.F++;
    else if (selectedType === 'J') scores.J++;
    else if (selectedType === 'P') scores.P++;
    
    currentQuestion++;
    
    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

// 결과 표시
function showResult() {
    const mbti = calculateMBTI();
    const character = characters[mbti];
    
    document.getElementById('resultMBTI').textContent = mbti;
    document.getElementById('characterImage').src = character.image;
    document.getElementById('characterName').textContent = character.name;
    document.getElementById('characterDescription').textContent = character.description;
    
    switchScreen(quizScreen, resultScreen);
}

// MBTI 계산
function calculateMBTI() {
    let mbti = '';
    
    // I or E
    mbti += scores.I >= scores.E ? 'I' : 'E';
    
    // S or N
    mbti += scores.S >= scores.N ? 'S' : 'N';
    
    // T or F
    mbti += scores.T >= scores.F ? 'T' : 'F';
    
    // J or P
    mbti += scores.J >= scores.P ? 'J' : 'P';
    
    return mbti;
}

// 퀴즈 재시작
function restartQuiz() {
    switchScreen(resultScreen, mainScreen);
    currentQuestion = 0;
    scores = { I: 0, E: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    selectedAnswer = null;
}

// 결과 공유
function shareResult() {
    const mbti = document.getElementById('resultMBTI').textContent;
    const characterName = document.getElementById('characterName').textContent;
    
    const shareText = `나는 '전지적 독자 시점' 캐릭터 중 ${characterName} (${mbti}) 성격이에요! 🎭`;
    
    if (navigator.share) {
        navigator.share({
            title: "'전지적 독자 시점' MBTI 캐릭터 검사",
            text: shareText
        });
    } else {
        // 클립보드 복사 (Share API 미지원 브라우저)
        navigator.clipboard.writeText(shareText).then(() => {
            alert('결과가 복사되었습니다!\n' + shareText);
        });
    }
}