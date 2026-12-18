/* =========================================
   ローディング処理
========================================= */

let restoreScreenSlideshow = null;
/* =====================================
   ブラウザの戻る操作によるSVG表示復元
===================================== */

window.addEventListener("pageshow", function (event) {

    if (!event.persisted) return;

    console.log("BFCacheからHOMEに復帰しました");

    const mainVisual = document.querySelector(".main-visual");
    const mainVisualSvg = document.getElementById("main-visual-svg");

    if (!mainVisual || !mainVisualSvg) return;

    // メインビジュアルの表示状態を維持
    mainVisual.classList.add("is-visible");

    // SVG内部のアニメーションを再開
    const restoreSvg = function () {

        const svgDocument = mainVisualSvg.contentDocument;

        if (!svgDocument) return;

        const svgRoot = svgDocument.documentElement;

        if (!svgRoot || svgRoot.tagName.toLowerCase() !== "svg") {
            return;
        }

        if (typeof svgRoot.unpauseAnimations === "function") {
            svgRoot.unpauseAnimations();
        }

        // 描画更新を促す
        mainVisualSvg.style.visibility = "hidden";

        requestAnimationFrame(function () {

            mainVisualSvg.style.visibility = "visible";

        });

        console.log("SVG表示復元処理を実行しました");

    };

        restoreSvg();

    // スライドショーの表示状態も復元
    requestAnimationFrame(function () {

        if (typeof restoreScreenSlideshow === "function") {

            restoreScreenSlideshow();

            console.log("スライドショーの表示を復元しました");

        }

    });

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
   let showScreenImage = null;

/* =====================================
   screen-object01 スライドショー
===================================== */


function startScreenSlideshow() {

    console.log("スライドショー開始関数が呼び出されました");
    console.log("画像数:", screenImages.length);
    console.log("リンク:", screenLink);

        // 現在読み込まれているSVGのボタンを取得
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

    // ドットボタンにイベントを登録
    function bindScreenDots(handler) {

        screenDots.forEach(function (dot, index) {

            // 同じボタンへの二重登録を防止
            if (dot.__screenSlideBound) return;

            dot.__screenSlideBound = true;

            dot.addEventListener("click", function () {

                console.log("クリック検出:", dot.id, index);

                handler(index);

            });

            dot.addEventListener("keydown", function (event) {

                if (
                    event.key === "Enter" ||
                    event.key === " "
                ) {

                    event.preventDefault();

                    handler(index);

                }

            });

        });

    }

    
// スライドショー開始済みならボタンの状態とイベントを復元
if (screenSlideshowStarted) {

    console.log("既存スライドショーのボタンを再接続");

    // 現在のスライド番号を新しいSVGに反映
    const currentActiveImage = Array.from(screenImages).findIndex(
        image => image.classList.contains("active")
    );

    if (currentActiveImage !== -1) {
        updateScreenDots(currentActiveImage);
    }

    // ボタンのイベントを再登録
    if (typeof showScreenImage === "function") {
        bindScreenDots(showScreenImage);
    }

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

        const currentSvgDocument =
            mainVisualSvg.contentDocument;

        if (!currentSvgDocument) return;

        const currentScreenDots = pcMediaQuery.matches
            ? currentSvgDocument.querySelectorAll(
                '#blue-buttons [id^="blue-button-"]'
              )
            : currentSvgDocument.querySelectorAll(
                '#_レイヤー_2 [id^="blue-button-"]'
              );

        currentScreenDots.forEach(function (dot, i) {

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
    // ブラウザの戻る操作後にスライドショーを復元
    restoreScreenSlideshow = function () {

        if (!screenImages.length || !screenLink) return;

        // 既存のタイマーを停止
        clearTimeout(slideshowTimer);
        clearTimeout(cleanupTimer);

        // すべての画像の表示状態をリセット
        screenImages.forEach(function (image) {

            image.classList.remove(
                "active",
                "zoom-out",
                "blur-out"
            );

        });

        // 現在の画像を再表示
        const currentImage = screenImages[currentIndex];

        currentImage.classList.add("active");

        void currentImage.offsetWidth;

        currentImage.classList.add("zoom-out");

        // リンク先を現在の画像に合わせる
        screenLink.href = urls[currentIndex];

        // ボタンとプログレスゲージを復元
        updateScreenDots(currentIndex);

        restartProgressGauge();

        // 自動切り替えを再開
        scheduleNextImage();

        console.log(
            "復元した画像:",
            currentIndex,
            "画像読み込み幅:",
            currentImage.naturalWidth
        );

    };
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

        // 現在のスライド切り替え関数を保存
    showScreenImage = showImage;

    // ドットボタンにイベント登録
    bindScreenDots(showScreenImage);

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
   外部SVG対応
   PC：ホバー / スマホ：タップ
   BFCache復帰対応
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const buttons = document.querySelectorAll(
        ".main-visual-button"
    );

    const isPC = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    buttons.forEach(function (button) {

        const svgObject = button.querySelector(
            ".main-visual-button-svg"
        );

        if (!svgObject) {
            console.log("外部SVGが見つかりません:", button);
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

        // 現在読み込まれているSVG要素を取得
        function getTypingElements() {

            const svgDocument = svgObject.contentDocument;

            if (!svgDocument) return null;

            const svgRoot = svgDocument.documentElement;

            if (
                !svgRoot ||
                svgRoot.tagName.toLowerCase() !== "svg"
            ) {
                return null;
            }

            const typingChars = [
                svgDocument.getElementById("typing-char-1"),
                svgDocument.getElementById("typing-char-2"),
                svgDocument.getElementById("typing-char-3"),
                svgDocument.getElementById("typing-char-4")
            ];

            const typingCursors = [
                svgDocument.getElementById("typing-cursor-1"),
                svgDocument.getElementById("typing-cursor-2"),
                svgDocument.getElementById("typing-cursor-3"),
                svgDocument.getElementById("typing-cursor-4")
            ];

            if (
                typingChars.some(char => !char) ||
                typingCursors.some(cursor => !cursor)
            ) {
                return null;
            }

            return {
                svgRoot,
                typingChars,
                typingCursors
            };
        }

        // 通常状態に戻す
        function resetTyping() {

            clearTypingTimers();

            button.classList.remove("is-active");

            const elements = getTypingElements();

            if (!elements) return;

            elements.svgRoot.classList.remove("is-active");

            elements.typingChars.forEach(function (char) {
                char.classList.remove("is-visible");
            });

            elements.typingCursors.forEach(function (cursor) {
                cursor.classList.remove("is-visible");
            });
        }

        // タイピング開始
        function startTyping() {

            clearTypingTimers();

            // イベント発生時点のSVGを取得
            const elements = getTypingElements();

            if (!elements) {
                console.log("ボタンSVGを取得できません:", button);
                return;
            }

            const {
                svgRoot,
                typingChars,
                typingCursors
            } = elements;

            button.classList.add("is-active");
            svgRoot.classList.add("is-active");

            typingChars.forEach(function (char) {
                char.classList.remove("is-visible");
            });

            typingCursors.forEach(function (cursor) {
                cursor.classList.remove("is-visible");
            });

            const startDelay = 200;
            const characterDelay = 180;

            typingChars.forEach(function (char, index) {

                const timer = setTimeout(function () {

                    char.classList.add("is-visible");

                    typingCursors.forEach(function (cursor) {
                        cursor.classList.remove("is-visible");
                    });

                    typingCursors[index].classList.add("is-visible");

                }, startDelay + characterDelay * index);

                typingTimers.push(timer);
            });
        }

        // 外部SVG読み込み確認
        function initializeButtonSvg() {

            const elements = getTypingElements();

            if (!elements) {
                console.log("ボタンSVG読み込み待機中:", button);
                return;
            }

            console.log(
                "ボタンSVG読み込み確認:",
                svgObject.getAttribute("data")
            );
        }

        // SVG読み込み完了時
        svgObject.addEventListener(
            "load",
            initializeButtonSvg
        );

        // 初回読み込み済みの場合
        initializeButtonSvg();

        // PC：マウスホバー
        if (isPC) {

            button.addEventListener(
                "mouseenter",
                startTyping
            );

            button.addEventListener(
                "mouseleave",
                resetTyping
            );

        }

        // スマホ：タップ
        else {

            button.addEventListener("click", function (event) {

                event.preventDefault();

                clearTimeout(navigationTimer);

                startTyping();

                navigationTimer = setTimeout(function () {

                    window.location.href = button.href;

                }, 900);

            });

        }

    });

    // ブラウザの戻る操作で復帰した場合
    window.addEventListener("pageshow", function (event) {

        if (!event.persisted) return;

        console.log("WORK・PROFILEのSVG復帰確認");

        buttons.forEach(function (button) {

            const svgObject = button.querySelector(
                ".main-visual-button-svg"
            );

            if (!svgObject) return;

            // 復帰後の現在のSVG文書を確認
            const svgDocument = svgObject.contentDocument;

            if (!svgDocument) {
                console.log("ボタンSVG復帰待機中:", button);
                return;
            }

            const svgRoot = svgDocument.documentElement;

            if (
                !svgRoot ||
                svgRoot.tagName.toLowerCase() !== "svg"
            ) {
                return;
            }

            // SVGアニメーションが停止している場合に再開
            if (typeof svgRoot.unpauseAnimations === "function") {
                svgRoot.unpauseAnimations();
            }

            console.log("ボタンSVG復帰確認完了:", button);
        });

    });

});

