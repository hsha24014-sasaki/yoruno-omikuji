// --- 1. データ定義（おみくじのコンテンツ群） ---
const fortunes = [
    {
        poem: "夕暮れの影の長さに\n自分のプライドを重ねて\n少しだけ切なくなってみる夜。",
        challenge: "明日は、改札を通る瞬間に心の中で『開けゴマ』と唱え、ドヤ顔を3秒キープしてください。"
    },
    {
        poem: "自動販売機の冷たい缶が\n掌の熱を奪っていく。\n宇宙の法則を感じる静寂。",
        challenge: "明日は、いつもと違う自動販売機で、普段絶対に買わない謎の飲み物を買ってみましょう。"
    },
    {
        poem: "時計の秒針が刻む音が\n誰かの足音のように聞こえたら\nそれは心が旅に出た証拠。",
        challenge: "明日は、心の中で会話するすべての人の語尾を、こっそり『〜にゃ』に変えてみてください。"
    },
    {
        poem: "コーヒーを混ぜるスプーンの渦に\n吸い込まれそうな明日を\nそっと見つめ返す。",
        challenge: "明日は、コーヒーを飲む時だけ心の中で貴族になりきり、見えない従者に優雅に頷いてみましょう。"
    }
];

// 星の海に漂うみんなの報告（ダミーデータ）
const communityNotes = [
    "改札で『開けゴマ』やったら本当に扉が開いて焦った（偶然）",
    "同僚の声を脳内で全員『〜にゃ』にしたら会議が平和になった。",
    "自販機で怪しいおしるこ買ったら意外と美味しかったにゃ",
    "見えない従者に頷きすぎて首が痛い社会人です",
    "影の長さを尊敬してみたら、ただの猫背を指摘された夜。"
];

// リアクション用のシュールな効果音（またはクロ猫のセリフ）
const reactions = ["星を流しました ☄️", "静かに光を灯しました 🌟", "クロ猫が代わりに頷いています 🐾"];

// --- 2. 初期セットアップ（背景の星空生成） ---
const starsContainer = document.getElementById('starsContainer');
for (let i = 0; i < 60; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.width = star.style.height = `${Math.random() * 3}px`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.setProperty('--duration', `${2 + Math.random() * 4}s`);
    starsContainer.appendChild(star);
}

// --- 3. 画面遷移とインタラクションロジック ---
const moon = document.getElementById('moon');
const mainScreen = document.getElementById('mainScreen');
const resultScreen = document.getElementById('resultScreen');
const communityScreen = document.getElementById('communityScreen');
const endingScreen = document.getElementById('endingScreen');

let isDragging = false;
let startX = 0;
let currentRotation = 0;

// 月を回す操作（マウス＆タッチ対応）
moon.addEventListener('mousedown', startRotate);
moon.addEventListener('touchstart', startRotate);
window.addEventListener('mousemove', rotate);
window.addEventListener('touchmove', rotate);
window.addEventListener('mouseup', endRotate);
window.addEventListener('touchend', endRotate);

function startRotate(e) {
    isDragging = true;
    startX = e.pageX || e.touches[0].pageX;
    moon.style.cursor = 'grabbing';
}

function rotate(e) {
    if (!isDragging) return;
    const x = e.pageX || e.touches[0].pageX;
    const deltaX = x - startX;
    currentRotation += deltaX * 0.5; // 回転の感度調整
    moon.style.transform = `rotate(${currentRotation}deg)`;
    startX = x;

    // 回している最中に星を流す演出を低確率でトリガー
    if (Math.random() < 0.15) {
        createShootingStar();
    }
}

function endRotate() {
    if (!isDragging) return;
    isDragging = false;
    moon.style.cursor = 'grab';

    // 一定以上回したら結果画面へ（トリガー）
    if (Math.abs(currentRotation) > 180) {
        triggerFortune();
    }
}

// 流れ星の生成
function createShootingStar() {
    const layer = document.getElementById('shootingStarsLayer');
    const star = document.createElement('div');
    star.className = 'shooting-star';
    star.style.top = `${Math.random() * 50}%`;
    star.style.right = `${Math.random() * 20}%`;
    layer.appendChild(star);
    
    setTimeout(() => star.remove(), 800);
}

// おみくじを引く処理
function triggerFortune() {
    // ぐるぐる回る大きな演出
    moon.style.transition = 'transform 1s cubic-bezier(0.25, 1, 0.5, 1)';
    moon.style.transform = `rotate(${currentRotation + 720}deg)`;
    
    // 大量の流れ星
    for(let i=0; i<15; i++) {
        setTimeout(createShootingStar, i * 80);
    }

    // 演出後に結果画面へ切り替え
    setTimeout(() => {
        const picked = fortunes[Math.floor(Math.random() * fortunes.length)];
        document.getElementById('poemText').innerText = picked.poem;
        document.getElementById('challengeText').innerText = picked.challenge;

        switchScreen(mainScreen, resultScreen);
    }, 1200);
}

// 画面切り替えユーティリティ
function switchScreen(from, to) {
    from.classList.remove('active');
    to.classList.add('active');
}

// --- 4. コミュニティ画面（星の海）のロジック ---
document.getElementById('toCommunityBtn').addEventListener('click', () => {
    switchScreen(resultScreen, communityScreen);
    setupOcean();
});

document.getElementById('backToResultBtn').addEventListener('click', () => {
    switchScreen(communityScreen, resultScreen);
});

function setupOcean() {
    const ocean = document.getElementById('oceanContainer');
    ocean.innerHTML = ''; // クリア

    communityNotes.forEach((note, index) => {
        const noteEl = document.createElement('div');
        noteEl.className = 'ocean-star';
        noteEl.innerText = note;
        
        // ランダムな位置に配置
        noteEl.style.left = `${5 + Math.random() * 45}%`;
        noteEl.style.top = `${10 + index * 18}%`;
        noteEl.style.animationDelay = `${index * 0.5}s`;

        // クリックしたらシュールなリアクションを返す
        noteEl.addEventListener('click', () => {
            const randomReaction = reactions[Math.floor(Math.random() * reactions.length)];
            alert(randomReaction);
        });

        ocean.appendChild(noteEl);
    });
}

// --- 5. エンディング（就寝）のロジック ---
document.getElementById('sleepBtn').addEventListener('click', () => {
    switchScreen(resultScreen, endingScreen);
    
    // 背景の光を徐々に完全に落とす
    setTimeout(() => {
        document.body.style.transition = 'background-color 2s';
        document.body.style.backgroundColor = '#000000';
    }, 1000);
});