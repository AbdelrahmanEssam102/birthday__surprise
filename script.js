// ==========================================
// ❤️ أنيميشن القلب النيون المتحرك على شاشة الإنترو
// ==========================================
const canvasContainer = document.getElementById('heart-canvas-container');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 6;

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
canvasContainer.appendChild(renderer.domElement);

function getHeartPoint(t) {
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    return new THREE.Vector3(x * 0.15, y * 0.15, 0);
}

const geometry = new THREE.BufferGeometry();
const vertices = [];
const totalParticles = 500;

for (let i = 0; i < totalParticles; i++) {
    const t = (i / totalParticles) * Math.PI * 2;
    const point = getHeartPoint(t);
    point.x += (Math.random() - 0.5) * 0.4;
    point.y += (Math.random() - 0.5) * 0.4;
    point.z += (Math.random() - 0.5) * 0.4;
    vertices.push(point.x, point.y, point.z);
}

geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));

const material = new THREE.PointsMaterial({
    color: 0xff007f,
    size: 0.07,
    transparent: true,
    opacity: 1.0,
    blending: THREE.AdditiveBlending,
    depthWrite: false
});

const heartParticles = new THREE.Points(geometry, material);
scene.add(heartParticles);

gsap.from(heartParticles.scale, { x: 0, y: 0, z: 0, duration: 2.5, ease: "elastic.out(1, 0.5)" });

let heartAnimId = null;
let isHeartRunning = true;

function animateHeart() {
    if (!isHeartRunning) return;
    heartAnimId = requestAnimationFrame(animateHeart);
    heartParticles.rotation.y += 0.01;
    renderer.render(scene, camera);
}
animateHeart();

window.addEventListener('resize', () => {
    if (!isHeartRunning) return;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// ==========================================
// ⏰ العداد التنازلي
// ==========================================
function updateCountdown() {
    const targetDate = new Date("Jun 24, 2026 00:00:00").getTime();
    const now = Date.now();
    const diff = targetDate - now;

    if (diff > 0) {
        const timeBoxes = document.querySelectorAll('#intro-countdown .time-box span');
        timeBoxes[0].innerText = Math.floor(diff / (1000 * 60 * 60 * 24));
        timeBoxes[1].innerText = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        timeBoxes[2].innerText = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        timeBoxes[3].innerText = Math.floor((diff % (1000 * 60)) / 1000);
    } else {
        clearInterval(countdownInterval);
        document.getElementById('welcome-title').innerText = "اكتمل القمر ودلوقتي وقت المفاجأة! 😍";
        document.getElementById('intro-countdown').style.display = 'none';
        document.getElementById('start-btn').style.display = 'inline-block';
    }
}
const countdownInterval = setInterval(updateCountdown, 1000);
updateCountdown();

function startEverything() {
    const overlay = document.getElementById('welcome-overlay');
    overlay.style.opacity = '0';

    setTimeout(() => {
        overlay.style.display = 'none';
        isHeartRunning = false;
        if (heartAnimId) cancelAnimationFrame(heartAnimId);
        scene.remove(heartParticles);
        geometry.dispose();
        material.dispose();
        renderer.dispose();
        canvasContainer.innerHTML = '';
    }, 800);

    togglePlay('song4');
}

// ==========================================
// ✉️ فتح الظرف
// ==========================================
function openEnvelope() {
    const envelope = document.getElementById('main-envelope');
    envelope.classList.add('open');
    document.querySelector('.hint-click-env').style.display = 'none';
    setTimeout(() => {
        document.getElementById('go-from-envelope').style.display = 'inline-block';
    }, 800);
}

// ==========================================
// 🎈 زينة الخلفية
// ==========================================
const heartsContainer = document.getElementById('hearts-container');
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    const icons = ['❤️', '🤍', '💖', '🎈', '🎉', '✨'];
    heart.innerHTML = icons[Math.floor(Math.random() * icons.length)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
    heart.style.fontSize = (Math.random() * 15 + 15) + 'px';
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}
setInterval(createHeart, 1000);

// ==========================================
// 😜 هروب زر "لأ"
// ==========================================
const btnNo = document.getElementById('btn-no');
const prankWrapper = document.querySelector('.prank-buttons-wrapper');

function escapeButton() {
    const maxX = Math.max(10, prankWrapper.clientWidth - btnNo.offsetWidth - 10);
    const maxY = Math.max(10, prankWrapper.clientHeight - btnNo.offsetHeight - 10);
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);
    btnNo.style.left = randomX + 'px';
    btnNo.style.top = randomY + 'px';
}
btnNo.addEventListener('mouseenter', escapeButton);
btnNo.addEventListener('touchstart', (e) => { e.preventDefault(); escapeButton(); }, { passive: false });

function answerYes() {
    document.getElementById('prank-question').style.display = 'none';
    prankWrapper.style.display = 'none';
    document.getElementById('prank-success-msg').style.display = 'block';
}

// ==========================================
// 🧭 شريط الذكريات
// ==========================================
const storyData = {
    0: { caption: "يلا بينا. كل 10% في ستيكر شوفيهم بالترتيب وبعدين اختاري نسبتك 😉", img: "image/000.jpg" },
    10: { caption: "اممممممم 😒😒😒😒 🌱", img: "image/10.jpg" },
    20: { caption: "بطلي هزار بقى 🔪", img: "image/20.jpg" },
    30: { caption: "ها إيه تاني؟؟؟؟؟؟", img: "image/30.jpg" },
    40: { caption: "في جييه 😡", img: "image/40.jpg" },
    50: { caption: "ده اللي ربنا قدرك عليه 🙄", img: "image/50.jpg" },
    60: { caption: "هتزودي ولا تونس مغاوري 😤", img: "image/60.jpg" },
    70: { caption: "بحبحيها شوية 🤏", img: "image/70.jpg" },
    80: { caption: "شكراً والله 🥰✨", img: "image/80.jpg" },
    90: { caption: "أنا يا بنتي شكراً على ثقتك الغالية ❤️❤️✨", img: "image/90.jpg" },
    100: { caption: "ااااااه إيه الحلاوة ديه 🤤🤤🤤", img: "image/100.jpg" }
};

const slider = document.getElementById('story-slider');
const rangeValue = document.getElementById('range-value');
const storyImg = document.getElementById('story-img');
const storyCaption = document.getElementById('story-caption');

slider.addEventListener('input', function() {
    const value = this.value;
    rangeValue.innerText = value;
    if (storyData[value]) {
        storyImg.src = storyData[value].img;
        storyCaption.innerText = storyData[value].caption;
    }
});

// ==========================================
// ⭐ كوكبة النجوم التفاعلية (قلب يضيء كلمة بكلمة)
// ==========================================
const starMessages = [
    "أول نجمة: ضحكتك بتصلّح أي يوم تقيل ✨",
    "تاني نجمة: بحب إنك فاكرة تفاصيلي الصغيرة 💛",
    "تالت نجمة: حتى سكوتنا سوا مريح 🌟",
    "رابع نجمة: إنتِ أول حد ييجي في بالي أتكلم معاه",
    "خامس نجمة: معاكي بحس بطمأنينة مختلفة 🤍",
    "سادس نجمة: خناقاتنا بتخلص وودنا بيفضل",
    "سابع نجمة: لسه بفرح لما اسمك يظهر",
    "تامن نجمة: نفسي نعمل ذكريات أحلى وأكتر",
    "تاسع نجمة: لو الزمن رجع هختارك تاني",
    "عاشر نجمة: كل سنة وإحنا سوا يا أغلى الناس ❤️"
];

const starCoords = [
    { x: 160, y: 78 },
    { x: 205, y: 42 },
    { x: 258, y: 58 },
    { x: 282, y: 112 },
    { x: 255, y: 168 },
    { x: 160, y: 248 },
    { x: 65,  y: 168 },
    { x: 38,  y: 112 },
    { x: 62,  y: 58 },
    { x: 115, y: 42 }
];

function createStarPath(cx, cy, spikes = 5, outerR = 13, innerR = 5.5) {
    let rot = (Math.PI / 2) * 3;
    const step = Math.PI / spikes;
    let d = "";
    for (let i = 0; i < spikes; i++) {
        d += `${i === 0 ? "M" : "L"} ${cx + Math.cos(rot) * outerR} ${cy + Math.sin(rot) * outerR} `;
        rot += step;
        d += `L ${cx + Math.cos(rot) * innerR} ${cy + Math.sin(rot) * innerR} `;
        rot += step;
    }
    return d + "Z";
}

(function initStarHeart() {
    const nodesGroup = document.getElementById("star-nodes");
    const linesGroup = document.getElementById("star-lines");
    const counterEl = document.getElementById("star-counter");
    const messageEl = document.getElementById("star-message");
    const finalBox = document.getElementById("star-final-box");
    if (!nodesGroup || !linesGroup) return;

    const svgNS = "http://www.w3.org/2000/svg";
    const litStars = new Set();

    const lines = starCoords.map((a, i) => {
        const b = starCoords[(i + 1) % starCoords.length];
        const line = document.createElementNS(svgNS, "line");
        line.setAttribute("x1", a.x);
        line.setAttribute("y1", a.y);
        line.setAttribute("x2", b.x);
        line.setAttribute("y2", b.y);
        line.classList.add("star-line");
        linesGroup.appendChild(line);
        return line;
    });

    starCoords.forEach((pt, idx) => {
        const g = document.createElementNS(svgNS, "g");
        g.classList.add("star-node");
        const path = document.createElementNS(svgNS, "path");
        path.setAttribute("d", createStarPath(pt.x, pt.y));
        g.appendChild(path);

        g.addEventListener("click", () => {
            if (!litStars.has(idx)) {
                litStars.add(idx);
                g.classList.add("lit");
                counterEl.innerText = `${litStars.size} من ${starCoords.length}`;

                const prevIndex = (idx - 1 + starCoords.length) % starCoords.length;
                if (litStars.has(prevIndex)) lines[prevIndex].classList.add("active");
                if (litStars.size === starCoords.length) {
                    lines.forEach(l => l.classList.add("active"));
                    finalBox.style.display = "block";
                }
            }
            messageEl.innerText = starMessages[idx] || "نورتي السما ✨";
        });

        nodesGroup.appendChild(g);
    });
})();

function celebrateStars(choiceText) {
    document.getElementById("star-message").innerText = `${choiceText} — أحلى سماء نورت بوجودك 💫`;
}

// ==========================================
// 🧠 لعبة الأسئلة الـ 5
// ==========================================
const quizQuestions = [
    { q: "هل أول مرة اتقابلنا فيها كانت في فصل الشتاء? ❄️", correct: true, success: { text: "صح! برافو عليكي 🧥", img: "image/true.jpg" }, fail: { text: "لأ غلط! إحنا اتقابلنا في بداية الشتاء 🥶", img: "image/false.jpg" } },
    { q: "طولي تحت 190 سم 🤔؟؟؟", correct: true, success: { text: "بالظبط صح! مفيش بني آدم أطول من كده 😂", img: "image/true.jpg" }, fail: { text: "أكيد غلط 🍔", img: "image/false.jpg" } },
    { q: "هل حماقي هو المغني المفضل اللي بنسمعه دايماً في خروجاتنا؟ 🎤", correct: false, success: { text: "شطورة! الإجابة غلط، لأننا بنحب عمرو دياب 🎵", img: "image/true.jpg" }, fail: { text: "لأ غلط.. 😉", img: "image/false.jpg" } },
    { q: "أنا اللي مصمم الموقع 💡؟؟؟", correct: true, success: { text: "أكيد صح! أنا السوفت وير", img: "image/true.jpg" }, fail: { text: "عيب عليكي بقى متصغرناش.. لأ طبعاً", img: "image/false.jpg" } },
    { q: "تفتكري أعرف عنك حاجات كتير؟؟؟", correct: true, success: { text: "أكيد.. أعرف حاجات كتير", img: "image/true.jpg" }, fail: { text: "لأ.. عارفك كويس", img: "image/false.jpg" } }
];

let currentQuestionIndex = 0;
function loadQuestion() {
    if (currentQuestionIndex < quizQuestions.length) {
        document.getElementById("quiz-box").style.display = "block";
        document.getElementById("quiz-feedback").classList.add("feedback-hidden");
        document.getElementById("question-number").innerText = `السؤال ${currentQuestionIndex + 1} من ${quizQuestions.length}`;
        document.getElementById("question-text").innerText = quizQuestions[currentQuestionIndex].q;
    } else {
        document.getElementById("quiz-box").style.display = "none";
        document.getElementById("quiz-feedback").classList.remove("feedback-hidden");
        document.getElementById("feedback-img").src = "image/Q kiss.jpg";
        document.getElementById("feedback-text").innerHTML = "🥳 مبروك خلصتي.. هل عرفتيني ❤️";
        document.getElementById("next-btn").style.display = "none";
    }
}

function checkAnswer(userAnswer) {
    const currentQuestion = quizQuestions[currentQuestionIndex];
    document.getElementById("quiz-box").style.display = "none";
    document.getElementById("quiz-feedback").classList.remove("feedback-hidden");
    const result = userAnswer === currentQuestion.correct ? currentQuestion.success : currentQuestion.fail;
    document.getElementById("feedback-img").src = result.img;
    document.getElementById("feedback-text").innerText = result.text;
}

function nextQuestion() {
    currentQuestionIndex++;
    loadQuestion();
}
loadQuestion();

// ==========================================
// 📝 الأسئلة المقالية و Google Sheets
// ==========================================
const essayQuestions = [
    "هل كنتي خايفة تفتحيها ليكون حد عاوز يهكر تليفونك 😂؟؟؟",
    "اخترتي نسبة حبك ليا كام 🌚؟؟؟",
    "إيه رأيك في الهدية 😁❤️؟؟؟",
    "لو جه واحد غريب وأعطاكِ صندوق وقالك فيه أسرار وفضايح كل اللي حواليكِ هل تفتحيه 😲 أو فاكس 😶؟؟؟",
    "لو نسختك الصغيرة شافتك دلوقتي هتكون فخورة بيكِ 👀؟؟؟",
    "إيه أكتر حاجة ممكن تفرحك 🧐؟؟؟",
    "إنتي معاكي مصباح علاء الدين وليكِ 3 أمنيات إيه هما الـ 3 أمنيات اللي هتطلبيهم 🌟؟؟؟",
    "مين أول شخص جه في دماغك حسيتي إنه هو اللي ورا الهدية ديه 🙋‍♂️🙋🙋‍♀️؟؟؟",
    "إيه أكتر موقف حصلك وخلاكي تضحكي من قلبك 🤣؟؟؟",
    "لو رجعتي بالزمن إيه أكتر حاجة هتكوني نفسك تغيريها 🫠؟؟؟"
];

let currentEssayIndex = 0;
const userAnswersLog = {};

function loadEssayQuestion() {
    if (currentEssayIndex < essayQuestions.length) {
        document.getElementById("essay-box").style.display = "block";
        document.getElementById("essay-final-box").style.display = "none";
        document.getElementById("essay-number").innerText = `السؤال ${currentEssayIndex + 1} من ${essayQuestions.length}`;
        document.getElementById("essay-question-text").innerText = essayQuestions[currentEssayIndex];
        document.getElementById("essay-answer-input").value = "";
    } else {
        document.getElementById("essay-box").style.display = "none";
        document.getElementById("essay-final-box").style.display = "block";
    }
}

function submitEssayAnswer() {
    const answerText = document.getElementById("essay-answer-input").value.trim();
    if (!answerText) { alert("اكتبي إجابتك الأول! 😉"); return; }
    userAnswersLog[`Question_${currentEssayIndex + 1}`] = answerText;
    currentEssayIndex++;
    loadEssayQuestion();
}

function sendAnswersToGoogleSheets() {
    const sheetMonkeyUrl = "https://api.sheetmonkey.io/form/wXtShfPxNao7B3dP6nNKp8";
    const statusText = document.getElementById("sheet-status-text");
    const sendBtn = document.getElementById("send-sheet-btn");

    statusText.innerText = "جاري حفظ الإجابات وتأمين الصندوق... ⏳";
    sendBtn.disabled = true;

    const payload = { ...userAnswersLog, submitted_at: new Date().toISOString() };

    fetch(sheetMonkeyUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    })
    .then(response => {
        if (response.ok) {
            statusText.innerHTML = "🎉 تم الإرسال وحفظ البيانات بنجاح وأمان كامل! كملي جولتك تحت 🔐";
            sendBtn.style.display = "none";
        } else {
            statusText.innerText = "حدث خطأ أثناء الإرسال، يرجى المحاولة مرة أخرى ❌";
            sendBtn.disabled = false;
        }
    })
    .catch(() => {
        statusText.innerText = "فشل الاتصال بالخادم، تحقق من الرابط ❌";
        sendBtn.disabled = false;
    });
}
loadEssayQuestion();

// ==========================================
// 🎵 التحكم بالصوت والأغاني
// ==========================================
function togglePlay(id) {
    const audio = document.getElementById(id);
    const icon = document.getElementById('icon-' + id);

    document.querySelectorAll('audio').forEach(el => {
        if (el.id !== id) {
            el.pause();
            el.currentTime = 0;
            const otherIcon = document.getElementById('icon-' + el.id);
            if (otherIcon) otherIcon.innerText = "▶️";
        }
    });

    if (audio.paused) {
        audio.play().catch(() => {});
        icon.innerText = "⏸️";
    } else {
        audio.pause();
        icon.innerText = "▶️";
    }
}

document.querySelectorAll('audio').forEach(el => {
    el.addEventListener('ended', () => {
        const icon = document.getElementById('icon-' + el.id);
        if (icon) icon.innerText = "▶️";
    });
});