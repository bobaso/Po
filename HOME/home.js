/* =========================================
   ローディング処理
========================================= */
/* =====================================
   ブラウザの戻る操作による復帰確認
===================================== */

window.addEventListener("pageshow", function (event) {

    console.log("ページ復帰を検出");
    console.log("BFCacheからの復帰:", event.persisted);

    const mainVisual = document.querySelector(".main-visual");
    const mainVisualSvg = document.getElementById("main-visual-svg");

    console.log("is-visible:",
        mainVisual
            ? mainVisual.classList.contains("is-visible")
            : "要素なし"
    );

    if (mainVisual) {

        const style = window.getComputedStyle(mainVisual);

        console.log("メインビジュアル opacity:", style.opacity);
        console.log("メインビジュアル visibility:", style.visibility);
        console.log("メインビジュアル display:", style.display);

        console.log(
            "メインビジュアルのサイズ:",
            mainVisual.getBoundingClientRect()
        );

    }

    if (mainVisualSvg) {

        console.log("SVG object:", mainVisualSvg);
        console.log("SVG objectのサイズ:",
            mainVisualSvg.getBoundingClientRect()
        );

        console.log(
            "SVG contentDocument:",
            mainVisualSvg.contentDocument
        );

        console.log(
            "SVG読み込み状態:",
            mainVisualSvg.contentDocument
                ? mainVisualSvg.contentDocument.documentElement.tagName
                : "未読み込み"
        );

    }

});
document.addEventListener("DOMContentLoaded", function () {




    /* =====================================
       HTML要素取得
    ===================================== */

const bootScreen =
    document.getElementById("boot-screen");

const loadingBar =
    document.getElementById("loading-bar");

const loadingScreen =
    document.getElementById("loading-screen");
const loadingSkipButton =
    document.getElementById("loadingSkipButton");
const loadingText =
    document.getElementById("loading-text");

const progressFill =
    document.getElementById("progress-fill");

const mainVisual =
    document.querySelector(".main-visual");

const object03 =
    document.querySelector(".object03");

const object03Terminal =
    document.querySelector(".object03-terminal");

const terminalText =
    document.getElementById("terminal-text");

  
/* =====================================
   SVG・screen-object 同期制御
===================================== */

const mainVisualSvg =
    document.getElementById("main-visual-svg");

const screenImages =
    document.querySelectorAll(".screen-object01-image");

const screenLink =
    document.querySelector("#screen-object01-link");

let svgReady = false;
let visualStartRequested = false;
let screenSlideshowStarted = false;

/* =====================================
   screen-object01 スライドショー
===================================== */


function startScreenSlideshow() {

    console.log("スライドショー開始関数が呼び出されました");
    console.log("画像数:", screenImages.length);
    console.log("リンク:", screenLink);

    if (screenSlideshowStarted) {
        console.log("既にスライドショーは開始済みです");
        return;
    }

    if (!screenImages.length || !screenLink) {
        console.log("開始できません：画像またはリンクが取得できていません");
        return;
    }

    screenSlideshowStarted = true;

    const urls = [
        "https://bobaso.github.io/Po/work/works/work02/index.html",
        "https://bobaso.github.io/Po/work/works/work07/index.html",
        "https://bobaso.github.io/Po/work/works/work06/index.html",
        "https://bobaso.github.io/Po/work/works/work01/index.html",
       "https://bobaso.github.io/Po/work/works/work06/index.html"
    ];

    const zoomDuration = 8000;
    const blurDuration = 1500;

    let currentIndex = 0;
    let slideshowTimer = null;
    let cleanupTimer = null;

            // SVG内の4つのバーを取得
    const svgDocument = mainVisualSvg.contentDocument;

const screenDots = svgDocument
    ? (
        pcMediaQuery.matches
            ? svgDocument.querySelectorAll(
                '#blue-buttons [id^="blue-button-"]'
              )
            : svgDocument.querySelectorAll(
                '#_レイヤー_2 [id^="blue-button-"]'
              )
      )
    : [];
console.log("SVG文書:", svgDocument);

console.log("SVG内のボタン数:", screenDots.length);

console.log(
    "取得したボタン:",
    Array.from(screenDots).map(dot => dot.id)
);
console.log(
    "ボタン取得数:",
    screenDots.length,
    "表示モード:",
    pcMediaQuery.matches ? "PC" : "モバイル"
);

// SVG内の白いプログレスゲージを取得
const progressAnimation = svgDocument
    ? svgDocument.getElementById("progress-animation")
    : null;


// 白いゲージを最初から再スタート
function restartProgressGauge() {

    if (
        !progressAnimation ||
        typeof progressAnimation.beginElement !== "function"
    ) {
        return;
    }

    try {

        progressAnimation.beginElement();

    } catch (error) {

        console.error(
            "プログレスゲージ再スタートエラー:",
            error
        );

    }

}
   
   
    // バーの選択状態を更新
    function updateScreenDots(index) {

        screenDots.forEach(function (dot, i) {

            dot.classList.toggle(
                "is-active",
                i === index
            );

        });

    }

    // 次の自動切り替えを予約
    function scheduleNextImage() {

        clearTimeout(slideshowTimer);

        slideshowTimer = setTimeout(function () {

            showImage(
                (currentIndex + 1) % screenImages.length
            );

        }, zoomDuration);

    }

    // 画像切り替え
    function showImage(index) {

        clearTimeout(slideshowTimer);
        clearTimeout(cleanupTimer);
    // 画像の切り替えに合わせてゲージも再スタート
    restartProgressGauge();
       
        // 現在の画像と同じ場合はタイマーだけ再設定
        if (index === currentIndex) {
            scheduleNextImage();
            return;
        }

        const currentImage =
            screenImages[currentIndex];

        const nextImage =
            screenImages[index];

        // 古い切り替え状態を整理
        screenImages.forEach(function (image) {

            if (image !== currentImage) {
                image.classList.remove(
                    "active",
                    "zoom-out",
                    "blur-out"
                );
            }

        });

        // 次の画像を表示
        nextImage.classList.add("active");

        void nextImage.offsetWidth;

        nextImage.classList.add("zoom-out");

        // 現在の画像をぼかして消す
        currentImage.classList.add("blur-out");

        // リンク先を更新
        screenLink.href = urls[index];

        // 現在の番号を更新
        currentIndex = index;

        // バーの色を更新
        updateScreenDots(currentIndex);

        // 古い画像を非表示にする
        cleanupTimer = setTimeout(function () {

            currentImage.classList.remove(
                "active",
                "zoom-out",
                "blur-out"
            );

        }, blurDuration);

        // 次の自動切り替え
        scheduleNextImage();
    }

    // 初期画像の設定
    screenImages.forEach(function (image) {

        image.classList.remove(
            "active",
            "zoom-out",
            "blur-out"
        );

    });

    screenImages[0].classList.add(
        "active",
        "zoom-out"
    );

    screenLink.href = urls[0];

    updateScreenDots(0);

    // バーのクリック・タップ操作

    screenDots.forEach(function (dot, index) {

        dot.addEventListener("click", function () {

    console.log("クリック検出:", dot.id, index);

    showImage(index);

});

        // キーボード操作にも対応
        dot.addEventListener("keydown", function (event) {

            if (
                event.key === "Enter" ||
                event.key === " "
            ) {

                event.preventDefault();

                showImage(index);

            }

        });

    });

    // 最初の自動切り替え
    scheduleNextImage();

}

/* =====================================
   両方のアニメーションを同時に開始
===================================== */


function startSynchronizedAnimations() {

    if (!visualStartRequested || !svgReady) return;

    const svgDocument =
        mainVisualSvg.contentDocument;

    if (!svgDocument) return;

    const svgRoot =
        svgDocument.documentElement;

    // 対応している環境だけSVGアニメーションを制御
    if (typeof svgRoot.setCurrentTime === "function") {
        svgRoot.setCurrentTime(0);
    }

    if (typeof svgRoot.unpauseAnimations === "function") {
        svgRoot.unpauseAnimations();
    }

    // SVGアニメーション制御の対応状況に関係なく
    // スライドショーとバーのクリック処理を開始
    startScreenSlideshow();
}



/* =====================================
   SVG読み込み
===================================== */

let initializedSvgDocument = null;

function initializeMainVisualSvg() {

    const svgDocument =
        mainVisualSvg.contentDocument;

    if (!svgDocument) return;

    // HTML文書ではなくSVG文書か確認
    const svgRoot = svgDocument.documentElement;

    if (
        !svgRoot ||
        svgRoot.tagName.toLowerCase() !== "svg"
    ) {
        console.log("SVG読み込み待機中:", svgRoot);
        return;
    }

    // 同じSVGを二重に初期化しない
    if (initializedSvgDocument === svgDocument) return;

    initializedSvgDocument = svgDocument;

    if (typeof svgRoot.pauseAnimations === "function") {
        svgRoot.pauseAnimations();
    }

    if (typeof svgRoot.setCurrentTime === "function") {
        svgRoot.setCurrentTime(0);
    }

    console.log(
        "SVG読み込み成功:",
        mainVisualSvg.getAttribute("data")
    );

    console.log(
    "SVG内のボタン取得数:",
    svgDocument.querySelectorAll('[id^="blue-button-"]').length
);
    

    svgReady = true;

    startSynchronizedAnimations();
}


// SVGの読み込み完了時
mainVisualSvg.addEventListener(
    "load",
    initializeMainVisualSvg
);


/* =====================================
   PC・スマホ別SVG読み込み
===================================== */

const pcMediaQuery = window.matchMedia(
    "(min-width: 769px)"
);

function loadMainVisualSvg() {

    const svgPath = pcMediaQuery.matches
        ? "../images/main-visual-pc.svg"
        : "../images/main-visual.svg";

    if (
        mainVisualSvg.getAttribute("data") === svgPath &&
        initializedSvgDocument === mainVisualSvg.contentDocument
    ) {
        return;
    }

    svgReady = false;
    initializedSvgDocument = null;

    mainVisualSvg.setAttribute("data", svgPath);

    console.log("読み込みSVG:", svgPath);
}


// 初回読み込み
loadMainVisualSvg();


// PC・スマホの表示幅が切り替わった場合
pcMediaQuery.addEventListener("change", function () {
    loadMainVisualSvg();
});



    /* =====================================
       起動画面の文字
    ===================================== */

    const bootLines = [
        "SYSTEM BOOTING...",
        "CHECKING MEMORY...",
        "LOADING SYSTEM FILES...",
        "WELCOME TO UMAKI SYSTEM..."
    ];


    /* =====================================
       タイピング速度
    ===================================== */

    const typingSpeed = 20;

    const lineDelay = 300;


    /* =====================================
       1行タイピング
    ===================================== */

    function typeLine(element, text) {

        return new Promise(function (resolve) {

            let index = 0;


            function typeCharacter() {

                if (index < text.length) {

                    element.textContent +=
                        text.charAt(index);

                    index++;

                    setTimeout(
                        typeCharacter,
                        typingSpeed
                    );

                } else {

                    setTimeout(
                        resolve,
                        lineDelay
                    );

                }

            }


            typeCharacter();

        });

    }

   
/* =========================================
   object03 MS-DOS風ターミナル
========================================= */

const terminalLines = [
"C:\\IO.SYS> SYSTEM CHECK",
"C:\\IO.SYS> MEMORY CHECK... OK",
"C:\\IO.SYS> DEVICE CHECK... OK",
"C:\\IO.SYS> NETWORK........ OK",
"C:\\IO.SYS> NFC SYSTEM.. READY",
"C:\\IO.SYS> LOADING DATA......",
"C:\\COMAND.SYS 13094  1-00-38 19",
"C:\\DISC.SYS    1628  5-15-27 25",
"C:\\MODE.SYS   39527  3-48-43 38",
"C:\\COM.SYS    19542  1-50-82 20",
];

let loadingFinished = false;
function startTerminalAnimation() {

    if (!terminalText) {
        return;
    }

    let lineIndex = 0;

    function showNextLine() {

        if (lineIndex >= terminalLines.length) {

            setTimeout(function () {

                terminalText.textContent = "";
                lineIndex = 0;

                showNextLine();

            }, 1000);

            return;
        }

        const line =
            terminalLines[lineIndex];

        let charIndex = 0;

        function typeCharacter() {

            if (charIndex < line.length) {

                terminalText.textContent +=
                    line.charAt(charIndex);

                charIndex++;

                setTimeout(
                    typeCharacter,
                    20
                );

            } else {

                terminalText.textContent += "\n";

                lineIndex++;

                setTimeout(
                    showNextLine,
                    180
                );
            }
        }

        typeCharacter();
    }

    showNextLine();
   
}
   /* =====================================
   ローディング完了処理
===================================== */

function finishLoading() {

   if (loadingFinished) return;

loadingFinished = true;
    /* =============================
       ローディング画面を終了
    ============================= */

    loadingScreen.style.display =
        "none";


/* =============================
   メインビジュアルを表示
============================= */

requestAnimationFrame(function () {

    requestAnimationFrame(function () {

        mainVisual.classList.add(
            "is-visible"
        );

        /* 同期アニメーション開始を許可 */

        visualStartRequested = true;

        startSynchronizedAnimations();

    });

});

object03.classList.add(
    "is-visible"
);

/* =============================
   object03を開く
============================= */

setTimeout(function () {

    object03.classList.add(
        "is-open"
    );

    /* =============================
       object03が開き切った後
       ターミナルを表示して開始
    ============================= */

    setTimeout(function () {

        object03Terminal.classList.add(
            "is-visible"
        );

        startTerminalAnimation();

    }, 800);

}, 200);
   }
    /* =====================================
       プログレスバー
    ===================================== */

function startLoadingProgress() {

    let progress = 0;

    const progressInterval =
        setInterval(function () {

            progress += 1;


            /* -----------------------------
               数値表示
            ----------------------------- */

            loadingText.textContent =
                "Loading... " + progress + "%";


            /* -----------------------------
               バーの進行
            ----------------------------- */

            progressFill.style.width =
                progress + "%";


            /* -----------------------------
               100%到達
            ----------------------------- */

            if (progress >= 100) {

                clearInterval(
                    progressInterval
                );

                finishLoading();

            }

        }, 20);

}


    /* =====================================
       起動画面
    ===================================== */

async function startBootSequence() {

    for (
        let i = 0;
        i < bootLines.length;
        i++
    ) {

        const line =
            document.getElementById(
                "line" + (i + 1)
            );

        await typeLine(
            line,
            bootLines[i]
        );
    }


    /* =================================
       起動画面を消す
    ================================= */

    bootScreen.classList.add(
        "is-hidden"
    );


    /* =================================
       背景を表示
    ================================= */

    loadingScreen.classList.add(
        "is-background"
    );


    /* =================================
       ロードバーを表示
    ================================= */

    loadingBar.style.display =
        "block";


    /* =================================
       ロード開始
    ================================= */

    startLoadingProgress();


    console.log(
        "BOOT COMPLETE"
    );

}
/* =====================================
   SKIPボタン
===================================== */

loadingSkipButton.addEventListener(
    "click",
    function () {

        bootScreen.classList.add(
            "is-hidden"
        );

        loadingScreen.classList.add(
            "is-background"
        );

        loadingBar.style.display =
            "block";

        loadingText.textContent =
            "Loading... 100%";

        progressFill.style.width =
            "100%";

        finishLoading();
    }
);
/* =====================================
   起動
===================================== */

const skipLoading =
    new URLSearchParams(
        window.location.search
    ).get("skipLoading") === "1";


if (skipLoading) {

    finishLoading();

} else {

    startBootSequence();

}

});


/* =========================================
   WORK・PROFILE共通
   PC：ホバー / スマホ：タップ
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const buttons = document.querySelectorAll(
        ".main-visual-button.button01, .main-visual-button.button02"
    );

    const isPC = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    buttons.forEach(function (button) {

        const typingChars = [
            button.querySelector("#typing-char-1"),
            button.querySelector("#typing-char-2"),
            button.querySelector("#typing-char-3"),
            button.querySelector("#typing-char-4")
        ];

        const cursor = button.querySelector(
            "#_x30_6_x5F_TYPING_x5F_CURSOR"
        );

        if (typingChars.some(char => !char) || !cursor) {
            console.log("Button typing elements not found");
            return;
        }

        let typingTimers = [];
        let navigationTimer = null;

        // タイマーを停止
        function clearTypingTimers() {

            typingTimers.forEach(function (timer) {
                clearTimeout(timer);
            });

            typingTimers = [];

        }

        // 通常状態に戻す
        function resetTyping() {

            clearTypingTimers();

            button.classList.remove("is-active");

            typingChars.forEach(function (char) {
                char.classList.remove("is-visible");
            });

            cursor.classList.remove("is-visible");

        }

        // タイピング開始
        function startTyping() {

            clearTypingTimers();

            button.classList.add("is-active");

            typingChars.forEach(function (char) {
                char.classList.remove("is-visible");
            });

            cursor.classList.remove("is-visible");

            const startDelay = 200;
            const characterDelay = 140;

            typingChars.forEach(function (char, index) {

                const timer = setTimeout(function () {
                    char.classList.add("is-visible");
                }, startDelay + characterDelay * index);

                typingTimers.push(timer);

            });

            // 全文字表示後にカーソルを表示
            const cursorTimer = setTimeout(function () {

                cursor.classList.add("is-visible");

            }, startDelay + characterDelay * typingChars.length);

            typingTimers.push(cursorTimer);

        }

        // PC：マウスホバー
        if (isPC) {

            button.addEventListener("mouseenter", startTyping);

            button.addEventListener("mouseleave", resetTyping);

        }

        // スマホ：タップ
        else {

            button.addEventListener("click", function (event) {

                event.preventDefault();

                clearTimeout(navigationTimer);

                startTyping();

                // タイピング完了後にページ遷移
                navigationTimer = setTimeout(function () {

                    window.location.href = button.href;

                }, 900);

            });

        }

    });

});


