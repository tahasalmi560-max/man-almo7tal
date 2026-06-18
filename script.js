const WORDS_DATA = {
    animals: {
        words: ['اسد', 'فيل', 'زرافة', 'نمر', 'ذئب', 'دب', 'قرد', 'حصان', 'جمل', 'غزال', 'ارنب', 'ثعلب', 'نسر', 'صقر', 'بومة', 'تمساح', 'قرش', 'دلفين', 'حوت', 'بطريق'],
        hints: ['ملك الغابة', 'ضخم بخرطوم', 'رقبة طويلة', 'مخطط', 'يعوي', 'يحب العسل', 'يتسلق', 'سريع', 'سفينة الصحراء', 'رشيق', 'يقفز', 'ماكر', 'طائر جارح', 'سريع', 'ليلية', 'خطير', 'مفترس البحر', 'ذكي', 'اضخم', 'لا يطير']
    },
    food: {
        words: ['بيتزا', 'برجر', 'شاورما', 'كبسة', 'مندي', 'منسف', 'فلافل', 'حمص', 'تبولة', 'فتوش', 'كنافة', 'بقلاوة', 'بسبوسة', 'معمول', 'قهوة', 'شاي', 'عصير', 'ماء', 'تمر', 'عسل'],
        hints: ['ايطالية', 'امريكي', 'لحم ملفوف', 'رز سعودي', 'يمني', 'اردني', 'مقلية', 'طحينة', 'لبنانية', 'خبز', 'بالجبن', 'طبقات', 'سميد', 'كعك العيد', 'الصباح', 'احمر', 'فواكه', 'شفاف', 'نخيل', 'نحل']
    },
    countries: {
        words: ['السعودية', 'مصر', 'الامارات', 'قطر', 'الكويت', 'البحرين', 'عمان', 'الاردن', 'لبنان', 'سوريا', 'العراق', 'اليمن', 'المغرب', 'الجزائر', 'تونس', 'ليبيا', 'فلسطين', 'تركيا', 'ايران', 'اليابان'],
        hints: ['الحرمين', 'الكنانة', 'برج خليفة', 'كاس العالم', 'دنانير', 'جزيرة', 'سلطنة', 'البتراء', 'بيروت', 'دمشق', 'بغداد', 'صنعاء', 'الرباط', 'المليون شهيد', 'قرطاج', 'طرابلس', 'القدس', 'اسطنبول', 'طهران', 'طوكيو']
    },
    sports: {
        words: ['كرة قدم', 'كرة سلة', 'تنس', 'سباحة', 'جري', 'ملاكمة', 'مصارعة', 'جودو', 'كاراتيه', 'تايكوندو', 'فروسية', 'رماية', 'طائرة', 'يد', 'جولف', 'بولينج', 'سنوكر', 'شطرنج', 'سباق سيارات', 'فورمولا'],
        hints: ['11 لاعب', 'سلة', 'مضرب', 'ماء', 'ماراثون', 'قفازات', 'بساط', 'يابانية', 'احزمة', 'ركلات', 'حصان', 'سهام', 'شبكة', '7 لاعبين', 'عصا صغيرة', 'كرات', 'عصا طويلة', 'ملوك', 'حلبة', 'سريعة جدا']
    },
    movies: {
        words: ['تايتنك', 'افاتار', 'سبايدرمان', 'باتمان', 'سوبرمان', 'ايرون مان', 'ثور', 'هالك', 'كابتن امريكا', 'المنتقمون', 'حرب النجوم', 'هاري بوتر', 'ملك الخواتم', 'العراب', 'جوكر', 'الاسد الملك', 'فروزن', 'توي ستوري', 'شركة المرعبين', 'نيمو'],
        hints: ['سفينة', 'ازرق', 'عنكبوت', 'وطواط', 'كريبتون', 'حديدي', 'مطرقة', 'اخضر', 'درع', 'فريق', 'فضاء', 'ساحر', 'خاتم', 'مافيا', 'مهرج', 'سيمبا', 'ثلج', 'العاب', 'وحوش', 'سمكة']
    },
    celebrities: {
        words: ['محمد عبده', 'راشد الماجد', 'ماجد المهندس', 'عمرو دياب', 'تامر حسني', 'كاظم الساهر', 'اليسا', 'نانسي عجرم', 'احلام', 'اصالة', 'عادل امام', 'احمد حلمي', 'محمد هنيدي', 'كريم عبدالعزيز', 'ياسر جلال', 'هند صبري', 'منى زكي', 'يسرا', 'غادة عبدالرازق', 'حياة الفهد'],
        hints: ['فنان العرب', 'سعودي', 'عراقي', 'الهضبة', 'نجم الجيل', 'قيصر', 'لبنانية', 'يا طبطب', 'اماراتية', 'سورية', 'الزعيم', 'كوميدي', 'فول الصين', 'ابن', 'اخ رامز', 'تونسية', 'زوجة احمد حلمي', 'قديرة', 'مصرية', 'كويتية']
    },
    anime: {
        words: ['ناروتو', 'ون بيس', 'دراغون بول', 'اتاك اون تايتن', 'ديث نوت', 'بليتش', 'هنتر', 'كونان', 'ديجيمون', 'بوكيمون', 'يوغي', 'كابتن ماجد', 'عدنان ولينا', 'جرندايزر', 'سالي', 'ليدي', 'جزيرة الكنز', 'ريمي', 'فلونة', 'سندباد'],
        hints: ['نينجا', 'قراصنة', 'كرات التنين', 'عمالقة', 'مذكرة', 'سياف', 'صياد', 'محقق', 'رقمية', 'بيكاتشو', 'اوراق', 'كرة قدم', 'مستقبل', 'روبوت', 'يتيمة', 'اميرة', 'قراصنة', 'فتاة', 'عائلة', 'بحار']
    },
    jobs: {
        words: ['طبيب', 'مهندس', 'معلم', 'طيار', 'محامي', 'صحفي', 'ممرض', 'صيدلي', 'مبرمج', 'مصمم', 'محاسب', 'طباخ', 'نجار', 'حداد', 'سباك', 'كهربائي', 'ميكانيكي', 'سائق', 'شرطي', 'عسكري'],
        hints: ['يعالج', 'يبني', 'مدرسة', 'طائرة', 'محكمة', 'اخبار', 'يساعد', 'ادوية', 'كود', 'يرسم', 'ارقام', 'مطبخ', 'خشب', 'حديد', 'مواسير', 'اسلاك', 'سيارات', 'سيارة', 'امن', 'جيش']
    },
    places: {
        words: ['مدرسة', 'مستشفى', 'مطار', 'مسجد', 'حديقة', 'شاطئ', 'مول', 'مطعم', 'مقهى', 'مكتبة', 'متحف', 'سينما', 'ملعب', 'جامعة', 'فندق', 'بنك', 'صيدلية', 'مخبز', 'سوبرماركت', 'محطة'],
        hints: ['طلاب', 'مرضى', 'طائرات', 'صلاة', 'اشجار', 'رمل', 'تسوق', 'طعام', 'قهوة', 'كتب', 'اثار', 'افلام', 'مباريات', 'كبار', 'غرف', 'مال', 'ادوية', 'خبز', 'بقالة', 'قطار']
    },
    arabic_food: {
        words: ['مجبوس', 'هريس', 'ثريد', 'مطبق', 'مرقوق', 'جريش', 'عصيدة', 'قرصان', 'مضغوط', 'سليق', 'معصوب', 'مطازيز', 'كليجا', 'حنيني', 'مراصيع', 'لقيمات', 'جبنية', 'مفطح', 'محشي', 'ورق عنب'],
        hints: ['كويتي', 'قمح', 'خبز مرق', 'يمني', 'عجين', 'قمح مجروش', 'تمر', 'بر', 'لحم مضغوط', 'رز ابيض', 'موز', 'عجين', 'قصيم', 'تمر', 'فطائر', 'عسل', 'جبن', 'خروف كامل', 'خضار', 'محشي']
    },
    series: {
        words: ['باب الحارة', 'طاش', 'العاصوف', 'رشاش', 'الميراث', 'شباب البومب', 'سيلفي', 'مخرج 7', 'الاختيار', 'الكبير', 'صراع العروش', 'بريكنج باد', 'فريندز', 'ذا اوفيس', 'سترينجر ثينقز', 'لا كاسا', 'ناركوس', 'بيكي بلايندرز', 'وادي الذئاب', 'نور'],
        hints: ['شامي', 'سعودي كوميدي', 'نجد', 'مجرم', 'سعودي', 'شباب', 'ناصر القصبي', 'نفس الممثل', 'مصري', 'صعيدي', 'تنانين', 'كيمياء', 'اصدقاء', 'مكتب', 'اطفال', 'سرقة', 'مخدرات', 'عصابات', 'تركي', 'تركي رومانسي']
    },
    games: {
        words: ['ببجي', 'فورتنايت', 'ماين كرافت', 'فيفا', 'كول اوف ديوتي', 'جاتا', 'روبلوكس', 'امونج اس', 'فال جايز', 'روكيت ليج', 'ليج اوف ليجندز', 'دوتا', 'اوفرواتش', 'ابكس', 'فالورانت', 'جينشن', 'فري فاير', 'كلاش', 'كاندي كراش', 'صب واي'],
        hints: ['باتل رويال', 'بناء', 'مكعبات', 'كرة قدم', 'حرب', 'عالم مفتوح', 'اطفال', 'محتال', 'سباق', 'سيارات', 'موبا', 'موبا قديم', 'ابطال', 'باتل رويال', 'تكتيكي', 'انمي', 'موبايل', 'قرية', 'حلوى', 'قطار']
    },
    brands: {
        words: ['ابل', 'سامسونج', 'نايك', 'اديداس', 'مرسيدس', 'بي ام', 'تويوتا', 'هوندا', 'ماكدونالدز', 'كنتاكي', 'ستاربكس', 'كوكاكولا', 'بيبسي', 'نستله', 'سوني', 'مايكروسوفت', 'جوجل', 'فيسبوك', 'انستقرام', 'تيك توك'],
        hints: ['تفاحة', 'كوري', 'علامة صح', 'ثلاث خطوط', 'نجمة', 'الماني', 'ياباني', 'ياباني', 'برجر', 'دجاج', 'قهوة', 'احمر', 'ازرق', 'شوكولاتة', 'بلايستيشن', 'ويندوز', 'بحث', 'ازرق', 'صور', 'فيديوهات قصيرة']
    },
    youtubers: {
        words: ['ابو فلة', 'نور ستارز', 'بندريتا', 'عائلة مشيع', 'سعودي ريبورترز', 'دي ون', 'اوسمز', 'مستر بيست', 'بيو دي باي', 'ماركيبلاير', 'جاك سبتك', 'لوجان بول', 'كاي اس اي', 'سايدمن', 'ويلسون', 'شونق', 'ابو جوليا', 'جو حطاب', 'احمد حسن', 'زينب'],
        hints: ['اماراتي', 'عراقية', 'سعودي العاب', 'عائلة', 'توأم', 'كويتي', 'كويتي', 'امريكي غني', 'سويدي', 'العاب', 'انجليزي', 'ملاكمة', 'رابر', 'مجموعة', 'كوري', 'طبخ', 'فلسطيني', 'سفر', 'مصري', 'عراقية']
    }
};

let audioContext = null;
let roundNumber = 1;

function initAudio() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
}

function playSound(type) {
    initAudio();
    const sounds = {
        click: { freq: 800, duration: 0.1, type: 'sine' },
        start: { freq: 523, duration: 0.3, type: 'sine' },
        reveal: { freq: 600, duration: 0.4, type: 'sine' },
        tick: { freq: 1000, duration: 0.05, type: 'square' },
        vote: { freq: 700, duration: 0.2, type: 'sine' },
        win: [{ freq: 523, duration: 0.2 }, { freq: 659, duration: 0.2 }, { freq: 784, duration: 0.4 }],
        lose: [{ freq: 400, duration: 0.3 }, { freq: 300, duration: 0.5 }]
    };

    const play = (freq, dur, waveType = 'sine') => {
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        osc.connect(gain);
        gain.connect(audioContext.destination);
        osc.frequency.value = freq;
        osc.type = waveType;
        gain.gain.setValueAtTime(0.3, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + dur);
        osc.start(audioContext.currentTime);
        osc.stop(audioContext.currentTime + dur);
    };

    const sound = sounds[type];
    if (Array.isArray(sound)) {
        sound.forEach((s, i) => setTimeout(() => play(s.freq, s.duration), i * 200));
    } else if (sound) {
        play(sound.freq, sound.duration, sound.type);
    }
}

function createConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const confetti = [];
    const colors = ['#FF6B9D', '#FF8E53', '#FEC163', '#4ECDC4', '#FF6B6B'];

    for (let i = 0; i < 150; i++) {
        confetti.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            r: Math.random() * 6 + 2,
            d: Math.random() * 2 + 1,
            color: colors[Math.floor(Math.random() * colors.length)],
            tilt: Math.random() * 10 - 5
        });
    }

    let animationId;
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confetti.forEach((c, i) => {
            ctx.beginPath();
            ctx.fillStyle = c.color;
            ctx.ellipse(c.x, c.y, c.r, c.r * 0.6, c.tilt, 0, Math.PI * 2);
            ctx.fill();

            c.y += c.d;
            c.tilt += 0.1;
            c.x += Math.sin(c.tilt) * 0.5;

            if (c.y > canvas.height) {
                confetti[i] = {
                    x: Math.random() * canvas.width,
                    y: -10,
                    r: c.r,
                    d: c.d,
                    color: c.color,
                    tilt: Math.random() * 10 - 5
                };
            }
        });
        animationId = requestAnimationFrame(draw);
    }

    draw();
    setTimeout(() => {
        cancelAnimationFrame(animationId);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }, 4000);
}

let gameState = {
    playerCount: 5,
    playerNames: [],
    imposterCount: 1,
    category: 'animals',
    secretWord: '',
    secretHint: '',
    imposters: [],
    currentPlayer: 0,
    currentVoter: 0,
    timer: 60,
    hasTimer: true,
    timerInterval: null,
    votes: {},
    voteResults: {},
    crewWins: 0,
    imposterWins: 0,
    useHints: true,
    totalGames: 0
};

window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        document.getElementById('loading-screen').classList.add('hidden');
        document.getElementById('setup-screen').classList.add('active');
        playSound('start');
    }, 3000);
    updateStats();
});

const screens = {
    setup: document.getElementById('setup-screen'),
    role: document.getElementById('role-screen'),
    discussion: document.getElementById('discussion-screen'),
    individualVote: document.getElementById('individual-vote-screen'),
    voteResults: document.getElementById('vote-results-screen'),
    results: document.getElementById('results-screen')
};

document.getElementById('set-names-btn').addEventListener('click', () => { playSound('click'); setupPlayerNames(); });
document.getElementById('start-btn').addEventListener('click', () => { playSound('start'); startGame(); });
document.getElementById('reveal-btn').addEventListener('click', () => { playSound('reveal'); revealRole(); });
document.getElementById('hide-btn').addEventListener('click', () => { playSound('click'); nextPlayer(); });
document.getElementById('skip-btn').addEventListener('click', () => { playSound('click'); nextPlayer(); });
document.getElementById('vote-btn').addEventListener('click', () => { playSound('click'); startIndividualVoting(); });
document.getElementById('next-voter-btn').addEventListener('click', () => { playSound('vote'); nextVoter(); });
document.getElementById('show-final-results-btn').addEventListener('click', () => { playSound('click'); showResults(); });
document.getElementById('play-again-btn').addEventListener('click', () => { playSound('start'); playAgain(); });
document.getElementById('new-game-btn').addEventListener('click', () => { playSound('click'); newGame(); });

function showScreen(screenName) {
    Object.values(screens).forEach(s => s.classList.remove('active'));
    screens[screenName].classList.add('active');
}

function setupPlayerNames() {
    const count = parseInt(document.getElementById('player-count').value);
    const container = document.getElementById('names-container');
    container.innerHTML = '';
    container.classList.remove('hidden');
    for (let i = 0; i < count; i++) {
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'name-input';
        input.placeholder = `اسم اللاعب ${i + 1}`;
        input.value = `اللاعب ${i + 1}`;
        input.addEventListener('input', () => playSound('click'));
        container.appendChild(input);
    }
}

function startGame() {
    gameState.playerCount = parseInt(document.getElementById('player-count').value);
    gameState.imposterCount = parseInt(document.getElementById('imposter-count').value);
    gameState.category = document.getElementById('category').value;
    const timerValue = parseInt(document.getElementById('timer-duration').value);
    gameState.hasTimer = timerValue > 0;
    gameState.timer = timerValue;
    gameState.useHints = document.getElementById('hint-mode').checked;

    const nameInputs = document.querySelectorAll('.name-input');
    gameState.playerNames = nameInputs.length > 0
       ? Array.from(nameInputs).map(input => input.value || `اللاعب ${Array.from(nameInputs).indexOf(input) + 1}`)
        : Array.from({length: gameState.playerCount}, (_, i) => `اللاعب ${i + 1}`);

    if (document.getElementById('chaos-mode').checked) {
        gameState.imposterCount = Math.floor(Math.random() * Math.min(3, gameState.playerCount - 1)) + 1;
    }

    const categoryData = WORDS_DATA[gameState.category];
    const wordIndex = Math.floor(Math.random() * categoryData.words.length);
    gameState.secretWord = categoryData.words[wordIndex];
    gameState.secretHint = categoryData.hints[wordIndex];

    gameState.imposters = [];
    while (gameState.imposters.length < gameState.imposterCount) {
        const randomPlayer = Math.floor(Math.random() * gameState.playerCount);
        if (!gameState.imposters.includes(randomPlayer)) {
            gameState.imposters.push(randomPlayer);
        }
    }

    gameState.currentPlayer = 0;
    gameState.currentVoter = 0;
    gameState.votes = {};
    gameState.voteResults = {};
    updatePlayerDisplay();
    showScreen('role');
}

function updatePlayerDisplay() {
    document.getElementById('player-name-display').textContent = gameState.playerNames[gameState.currentPlayer];
    document.getElementById('player-progress').textContent = gameState.currentPlayer + 1;
    document.getElementById('total-players').textContent = gameState.playerCount;
}

function revealRole() {
    const flipCard = document.getElementById('flip-card');
    flipCard.classList.add('flipped');

    const roleBadge = document.getElementById('role-badge');
    const wordDisplay = document.getElementById('role-word');
    const hintDisplay = document.getElementById('role-hint');

    if (gameState.imposters.includes(gameState.currentPlayer)) {
        roleBadge.textContent = 'محتال';
        roleBadge.className = 'imposter';
        wordDisplay.textContent = 'أنت المحتال!';
        wordDisplay.style.color = '#FF8E53';
        hintDisplay.textContent = gameState.useHints? `تلميح: ${gameState.secretHint}` : 'لا توجد تلميحات - خمن من كلام الآخرين';
        hintDisplay.style.display = 'block';
    } else {
        roleBadge.textContent = 'طاقم';
        roleBadge.className = 'crew';
        wordDisplay.textContent = gameState.secretWord;
        wordDisplay.style.color = '#FF6B9D';
        hintDisplay.style.display = 'none';
    }
}

function nextPlayer() {
    const flipCard = document.getElementById('flip-card');
    flipCard.classList.remove('flipped');

    setTimeout(() => {
        if (gameState.currentPlayer < gameState.playerCount - 1) {
            gameState.currentPlayer++;
            updatePlayerDisplay();
        } else {
            startDiscussion();
        }
    }, 500);
}

function startDiscussion() {
    showScreen('discussion');
    const playersList = document.getElementById('players-list');
    playersList.innerHTML = gameState.playerNames.map(name => `<div class="player-tag">${name}</div>`).join('');

    if (gameState.hasTimer) {
        let timeLeft = gameState.timer;
        updateTimer(timeLeft);
        gameState.timerInterval = setInterval(() => {
            timeLeft--;
            if (timeLeft <= 10) {
                document.getElementById('timer').classList.add('warning');
                playSound('tick');
            }
            updateTimer(timeLeft);
            if (timeLeft <= 0) {
                clearInterval(gameState.timerInterval);
                startIndividualVoting();
            }
        }, 1000);
    } else {
        document.getElementById('timer').textContent = '∞';
        document.getElementById('timer').style.color = 'var(--text-muted)';
    }
}

function updateTimer(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    document.getElementById('timer').textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function startIndividualVoting() {
    if (gameState.timerInterval) clearInterval(gameState.timerInterval);
    gameState.currentVoter = 0;
    gameState.voteResults = {};
    gameState.playerNames.forEach((_, i) => { gameState.voteResults[i] = 0; });
    showScreen('individualVote');
    setupIndividualVote();
}

function setupIndividualVote() {
    document.getElementById('voting-player-name').textContent = gameState.playerNames[gameState.currentVoter];
    document.getElementById('voted-count').textContent = gameState.currentVoter;
    document.getElementById('total-voters').textContent = gameState.playerCount;

    const voteOptions = document.getElementById('individual-vote-options');
    voteOptions.innerHTML = '';

    gameState.playerNames.forEach((name, index) => {
        if (index!== gameState.currentVoter) {
            const option = document.createElement('div');
            option.className = 'vote-option';
            option.textContent = name;
            option.onclick = () => selectIndividualVote(index, option);
            voteOptions.appendChild(option);
        }
    });

    document.getElementById('next-voter-btn').disabled = true;
}

function selectIndividualVote(playerIndex, element) {
    playSound('vote');
    document.querySelectorAll('.vote-option').forEach(opt => opt.classList.remove('selected'));
    element.classList.add('selected');
    gameState.votes[gameState.currentVoter] = playerIndex;
    document.getElementById('next-voter-btn').disabled = false;
}

function nextVoter() {
    if (gameState.currentVoter < gameState.playerCount - 1) {
        gameState.currentVoter++;
        setupIndividualVote();
    } else {
        showVoteResults();
    }
}

function showVoteResults() {
    showScreen('voteResults');
    Object.values(gameState.votes).forEach(votedIndex => {
        gameState.voteResults[votedIndex]++;
    });

    const chartContainer = document.getElementById('vote-chart');
    chartContainer.innerHTML = '';
    const maxVotes = Math.max(...Object.values(gameState.voteResults));

    gameState.playerNames.forEach((name, index) => {
        const votes = gameState.voteResults[index];
        const percentage = gameState.playerCount > 0? (votes / gameState.playerCount) * 100 : 0;
        const barDiv = document.createElement('div');
        barDiv.className = 'vote-bar';
        barDiv.innerHTML = `
            <div class="vote-bar-label">
                <span>${name}</span>
                <span>${votes} صوت</span>
            </div>
            <div class="vote-bar-fill">
                <div class="vote-bar-progress" style="width: ${percentage}%"></div>
            </div>
        `;
        chartContainer.appendChild(barDiv);
    });
}

function showResults() {
    showScreen('results');
    let maxVotes = 0;
    let mostVotedPlayer = 0;
    Object.entries(gameState.voteResults).forEach(([index, votes]) => {
        if (votes > maxVotes) {
            maxVotes = votes;
            mostVotedPlayer = parseInt(index);
        }
    });

    const votedIsImposter = gameState.imposters.includes(mostVotedPlayer);
    const winnerText = document.getElementById('winner-text');

    if (votedIsImposter) {
        winnerText.textContent = '🎉 فاز الطاقم!';
        winnerText.className = 'winner crew';
        gameState.crewWins++;
        playSound('win');
        createConfetti();
    } else {
        winnerText.textContent = '😈 فاز المحتال!';
        winnerText.className = 'winner imposter';
        gameState.imposterWins++;
        playSound('lose');
        document.body.style.animation = 'shake 0.5s ease';
        setTimeout(() => { document.body.style.animation = ''; }, 500);
    }

    gameState.totalGames++;
    document.getElementById('secret-word').textContent = gameState.secretWord;
    document.getElementById('imposters-list').textContent = gameState.imposters.map(i => gameState.playerNames[i]).join(', ');
    document.getElementById('most-voted').textContent = gameState.playerNames[mostVotedPlayer];
    document.getElementById('crew-wins').textContent = gameState.crewWins;
    document.getElementById('imposter-wins').textContent = gameState.imposterWins;
    updateStats();
}

function updateStats() {
    document.getElementById('total-games').textContent = gameState.totalGames;
    document.getElementById('round-number').textContent = gameState.totalGames + 1;

    if (gameState.totalGames > 0) {
        const crewRate = ((gameState.crewWins / gameState.totalGames) * 100).toFixed(0);
        const imposterRate = ((gameState.imposterWins / gameState.totalGames) * 100).toFixed(0);
        document.getElementById('crew-win-rate').textContent = crewRate + '%';
        document.getElementById('imposter-win-rate').textContent = imposterRate + '%';
    }
}

function playAgain() {
    gameState.currentVoter = 0;
    gameState.votes = {};
    gameState.voteResults = {};
    document.getElementById('timer').classList.remove('warning');
    startGame();
}

function newGame() {
    gameState.currentVoter = 0;
    gameState.votes = {};
    gameState.voteResults = {};
    document.getElementById('timer').classList.remove('warning');
    showScreen('setup');
}