// 
// 表示する画像ランクをランダム抽出する
// 

// 配列を用意する
const ssrImages = [
    'img/ssr01.webp',
    'img/ssr02.webp',
    'img/ssr03.webp'
];

const srImages = [
    'img/sr01.webp',
    'img/sr02.webp',
    'img/sr03.webp',
    'img/sr04.webp',
    'img/sr05.webp',
    'img/sr06.webp'
];

const rImages = [
    'img/r01.webp',
    'img/r02.webp',
    'img/r03.webp',
    'img/r04.webp',
    'img/r05.webp',
    'img/r06.webp',
    'img/r07.webp',
    'img/r08.webp',
    'img/r09.webp'
]

// 要素を取得する
const showCount = document.querySelector('#showCount');
const showScore = document.querySelector('#showScore');
const reelStrips = document.querySelectorAll('.reel_strip');
const showImages = document.querySelectorAll('.reel_strip img');
const btn = document.querySelector('#button');

// 残り回数を変数にする（初期値は10）
let count = 1;
// 残り回数を表示する
showCount.textContent = count;
// スコア合計を変数にする　（初期値は0）
let score = 0;
// スコア合計を表示する
showScore.textContent = score;



// 
// クリックイベントを追加する
btn.addEventListener('click', () => {

    // ボタン機能停止時停止
    btn.disabled = true;

    // 残り回数を１する
    showCount.classList.add('anime');
    count--;
    // 残り回数を表示する
    showCount.textContent = count;

    // if文（ボタン表記が「リトライ」だったら
    if (btn.textContent === 'リトライ') {

        // 関数を呼び出す
        resetGame();
        // ここでjsの処理をいったん終了させる
        return;
    }

    // ーーーーーーーーーーーーーーーーーーーーー
    // リールをもとの位置に戻す
    // ーーーーーーーーーーーーーーーーーーーーー
    for (let i = 0; i < reelStrips.length; i++) {

        // リールの位置をtransitionを解除する
        reelStrips[i].style.transition = 'none';
        // リールの位置をtransform:translateY(0)に戻す
        reelStrips[i].style.transform = 'translateY(0)';
    }


    // ーーーーーーーーーーーーーーーーーーーーーーー
    // ガチャランクをランダムに抽出する
    // ーーーーーーーーーーーーーーーーーーーーーーー
    resultImage = selectGacha();


    // ーーーーーーーーーーーーーーーーーーーーーーー
    // リール用のダミー画像を作成する
    // ーーーーーーーーーーーーーーーーーーーーーーー

    createDummy(resultImage);


    // ボタン停止状態を解除　１０００は１秒
    setTimeout(() => {
        showCount.classList.remove('anime');


        // スコア合計を表示する
        showScore.textContent = score.toLocaleString();

        // 残り回数が0になったら
        // ボタンの表記を「リトライ」に変更
        if (count === 0) {
            btn.textContent = 'リトライ';
        }
        btn.disabled = false;
    }, 1000);

});


// 最新の西暦年を表示する
// 

// 要素する得する
const thisYear = document.querySelector('#thisYear');

// パソコンから最新の日時情報を取得する
const date = new Date();

// 最新の西暦年を取り出す
const now = date.getFullYear();

// 要素に西暦年を反映させる
thisYear.textContent = now;


// ーーーーーーーーーーーーーー
// 関数｜リトライだった時の処理
// ーーーーーーーーーーーーーー
function resetGame() {

    // 残りの回数を１０回に戻す
    count = 10;
    showCount.textContent = count;
    // スコア合計を0点に戻す
    score = 0;
    showScore.textContent = score;

    // ループ処理（for文）
    for (let i = 0; i < showImages.length; i++) {

        // 画像を初期画像（ガチャガチャ）に戻す
        // showImages[i].src = 'img/gacha.webp';
        reelStrips[i].innerHTML = '<img src="img/gacha.webp" alt="ガチャガチャ画像”>';
        reelStrips[i].style.transition = 'none';
        reelStrips[i].style.transform = 'taranslateY(0)';

        // ボタン表記を「ガチャを引く」に戻す
        btn.textContent = 'ガチャを引く';
        // ボタン禁止状態を解除
        btn.disabled = false;

    }
};


// ーーーーーーーーーーーーーー
// 関数｜リトライだった時の処理
// ーーーーーーーーーーーーーー
function selectGacha() {
    // ガチャ画像をほ存するグローバル変数を用意
    let resultImage = [];


    // ループ処理をする（画像３つ分）++は１個ずつ増やすの意味
    for (let i = 0; i < showImages.length; i++) {

        // ランダム値（1～100）まで生成する
        const random = Math.floor(Math.random() * 100 + 1);
        // if文で画像ランクを判定する
        // 1～20だったらSSRを表示する
        if (random <= 20) {

            // 表示する画像をランダムで抽出する
            const ssrIndex = Math.floor(Math.random() * ssrImages.length);
            // 画像を表示する 
            resultImage.push(ssrImages[ssrIndex]);
            score += 1000;

        } else if (random <= 50) {

            // 21～50だったらSRを表示する
            // 表示する画像をランダムで抽出
            const srIndex = Math.floor(Math.random() * srImages.length);
            // 画像を表示する/
            resultImage.push(srImages[srIndex]);
            score += 100;

        } else {

            // 51～100だったらRを表示する
            // 表示する画像をランダムで抽出する
            const rIndex = Math.floor(Math.random() * rImages.length);
            // 画像を表示する

            resultImage.push(rImages[rIndex]);
            score += 10;
        }
    }
    return resultImage;
}

function createDummy(resultImage) {

    // ３つある配列を1つにまとめる
    const allImages = [...ssrImages, ...srImages, ...rImages];

    // ループ処理する（３画像分）
    for (let i = 0; i < reelStrips.length; i++) {

        // リセット処理()ダミー画像を削除
        reelStrips[i].innerHTML = '';

        // ループ処理(画像を作る×１０回)
        for (let j = 0; j < 10; j++) {

            // ダミー画像をランダムする出する
            const dummyRandom = Math.floor(Math.random() * allImages.length);
            // imgタグを新規に作成する
            const dummyImg = document.createElement('img');
            // imgタグのsrc属性にダミー画像のファイルパスを書き込む
            dummyImg.src = allImages[dummyRandom];
            // imgタグをHTML構造の中に差し込む
            reelStrips[i].appendChild(dummyImg);
        }

        // ーーーーーーーーーーーーーーーーーーーーーーー
        // 最終決定用のガチャ画像を表示する
        // ーーーーーーーーーーーーーーーーーーーーーーー

        // imgタグを新規に作成する
        const finalImg = document.createElement('img');
        // imgタグのsrc属性に最終決定用のガチャ画像のファイルパスを書き込む
        finalImg.src = resultImage[i];
        // imgタグをHTML構造の中に差し込む
        reelStrips[i].appendChild(finalImg);
        // ーーーーーーーーーーーーーーーーーーーーーーー
        // リールを巻きあげる
        // ーーーーーーーーーーーーーーーーーーーーーーー

        // リセット処理と衝突しないように、巻き上げ処理を0.05秒遅延させる
        setTimeout(() => {
            // JSで該当の要素にtransitionを付加する
            reelStrips[i].style.transition = 'transform 1s cubic-bezier(0.1,0.8,0.2,1)';


            // JSで該当の要素にtransformを付加する
            reelStrips[i].style.transform = 'translateY(-90.9%)';
        }, 50);
    }
}
