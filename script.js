// --- おみくじデータの定義 ---
const fortunePool = [
    {
        poem: "自分の影が\n自分より少しだけ賢そうに見える角度を探して、\n3分だけ尊敬してみよう。",
        challenge: "明日は、自分の影とすれ違う瞬間に、心の中で『お疲れ様です』と会釈してみましょう。"
    },
    {
        poem: "改札を通る瞬間、心の中で『開けゴマ』。\nもし開かなかったら、\n世界がまだ未完成なだけだ。",
        challenge: "明日は、自動改札機を通過した後に『フッ…まだ未完成か』と小さく呟いてください。"
    },
    {
        poem: "明日は、コーヒーを飲む時だけ\n心の中で貴族になりきって、\n見えない従者に頷いてみよう。",
        challenge: "明日は、デスクにカップを置く際、見えない従者へ優雅に手で合図を送ってください。"
    }
];

const oceanTalks = [
    "改札で心の中で唱えたら、後ろの人とタイミングがシンクロした。",
    "見えない従者が優秀すぎて、今日のコーヒーはいつもより高級な味がした気がする。",
    "影を3分間見つめていたら、通りすがりの野良猫にすごく不審な目で見られたにゃ。",
    "世界が未完成なので、明日は10分遅れて起きます。"
];

// 1. 環境星空の自動生成
const starsBg = document.getElementById('starsBg');
for (let i = 0; i < 45; i++) {
    const star = document.createElement('div');
    star.className = 'ambient-star';
    star.style.width = star.style.height = `${Math.random() * 2 + 1}px`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    starsBg.appendChild(star);
}

// 2. 360度回転ギミックのロジック実装
const crescentMoon = document.getElementById('crescentMoon');
const mainScreen = document.getElementById('mainScreen');
const resultScreen = document.getElementById('resultScreen');

let isInteracting = false;
let accumulatedRotation = 0;
let lastAngle = null;

crescentMoon.addEventListener('mousedown', startMoonTrack);
crescentMoon.addEventListener('touchstart', startMoonTrack, { passive: false });
window.addEventListener('mousemove', moveMoonTrack);
window.addEventListener('touchmove', moveMoonTrack, { passive: false });
window.addEventListener('mouseup', endMoonTrack);
window.addEventListener('touchend', endMoonTrack);

function getInteractionAngle(e) {
    const rect = crescentMoon.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    
    return Math.atan2(clientY - centerY, clientX - centerX) * (180 / Math.PI);
}

function startMoonTrack(e) {
    e.preventDefault();
    isInteracting = true;
    lastAngle = getInteractionAngle(e);
}

function moveMoonTrack(e) {
    if (!isInteracting) return;
    e.preventDefault();

    const currentAngle = getInteractionAngle(e);
    let angleDifference = currentAngle - lastAngle;

    if (angleDifference > 180) angleDifference -= 360;
    if (angleDifference < -180) angleDifference += 360;

    if (angleDifference > 0) {
        accumulatedRotation += angleDifference;
        crescentMoon.style.transform = `rotate(${accumulatedRotation}deg)`;
        
        if (Math.random() < 0.2) {
            triggerSingleStreak();
        }
    }

    lastAngle = currentAngle;

    if (accumulatedRotation >= 360) {
        isInteracting = false;
        completeRitual();
    }
}

function endMoonTrack() {
    isInteracting = false;
}

function triggerSingleStreak() {
    const layer = document.getElementById('shootingLayer');
    const streak = document.createElement('div');
    streak.className = 'streak';
    streak.style.top = `${Math.random() * 40}%`;
    streak.style.right = `${Math.random() * 30}%`;
    layer.appendChild(streak);
    setTimeout(() => streak.remove(), 600);
}

function completeRitual() {
    crescentMoon.style.transition = 'transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)';
    crescentMoon.style.transform = `rotate(${accumulatedRotation + 360}deg)`;

    for (let i = 0; i < 12; i++) {
        setTimeout(triggerSingleStreak, i * 60);
    }

    setTimeout(() => {
        const selected = fortunePool[Math.floor(Math.random() * fortunePool.length)];
        document.getElementById('poemText').innerText = selected.poem;
        document.getElementById('challengeText').innerText = selected.challenge;

        mainScreen.classList.remove('active');
        resultScreen.classList.add('active');
    }, 1000);
}

// 3. 星の海（コミュニティ）のロジック
const oceanScreen = document.getElementById('oceanScreen');
document.getElementById('goOceanBtn').addEventListener('click', () => {
    resultScreen.classList.remove('active');
    oceanScreen.classList.add('active');
    buildOceanStars();
});

document.getElementById('backToResultBtn').addEventListener('click', () => {
    oceanScreen.classList.remove('active');
    resultScreen.classList.add('active');
});

function buildOceanStars() {
    const mesh = document.getElementById('oceanMesh');
    mesh.innerHTML = '';
    
    oceanTalks.forEach((phrase, idx) => {
        const bubble = document.createElement('div');
        bubble.className = 'drifting-soul';
        bubble.innerText = phrase;
        bubble.style.left = `${10 + Math.random() * 40}%`;
        bubble.style.top = `${15 + idx * 20}%`;
        
        bubble.addEventListener('click', () => {
            bubble.style.borderColor = '#fef08a';
            bubble.style.transform = 'scale(1.05)';
            setTimeout(() => {
                bubble.style.transform = 'scale(1)';
            }, 200);
        });
        mesh.appendChild(bubble);
    });
}

// 4. 入眠クローズのロジック
const sleepScreen = document.getElementById('sleepScreen');
document.getElementById('goSleepBtn').addEventListener('click', () => {
    resultScreen.classList.remove('active');
    sleepScreen.classList.add('active');

    setTimeout(() => {
        document.body.style.transition = 'background-color 2.5s ease-in-out';
        document.body.style.backgroundColor = '#000000';
        sleepScreen.style.transition = 'opacity 2.5s';
        sleepScreen.style.opacity = '0.05';
    }, 1500);
});