/* =========================================
   ローディング処理
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    console.log("JavaScript START");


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

    console.log("bootScreen:", bootScreen);
    console.log("loadingBar:", loadingBar);
    console.log("loadingScreen:", loadingScreen);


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
   screen object01
   4枚の画像を順番に切り替える
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const images = document.querySelectorAll(".screen-object01-image");
    const link = document.querySelector("#screen-object01-link");

    if (!images.length || !link) return;

    const urls = [
        "https://bobaso.github.io/Po/work/works/work02/index.html",
        "https://bobaso.github.io/Po/work/works/work07/index.html",
        "https://bobaso.github.io/Po/work/works/work06/index.html",
        "https://bobaso.github.io/Po/work/works/work01/index.html"
    ];

    let currentIndex = 0;

    const zoomDuration = 8000;
    const blurDuration = 1500;

    function showNextImage() {

        const currentImage = images[currentIndex];

        // 次の画像へ進む
        currentIndex = (currentIndex + 1) % images.length;

        const nextImage = images[currentIndex];

        // リンク先も次の画像に変更
        link.href = urls[currentIndex];

        // 次の画像を表示
        nextImage.classList.add("active");

        // アニメーションを再スタート
        void nextImage.offsetWidth;

        nextImage.classList.add("zoom-out");

        // 現在の画像をぼかして消す
        currentImage.classList.add("blur-out");

        setTimeout(() => {

            currentImage.classList.remove(
                "active",
                "zoom-out",
                "blur-out"
            );

        }, blurDuration);

        setTimeout(showNextImage, zoomDuration);

    }

    // 最初の画像のリンク先
    link.href = urls[0];

    // 最初の画像のアニメーション開始
    images[0].classList.add("active", "zoom-out");

    setTimeout(showNextImage, zoomDuration);

});



/* =========================================
   スマホ版：ボタンのタップアニメーション
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const buttons = document.querySelectorAll(
        ".main-visual-button.button01, .main-visual-button.button02"
    );

    buttons.forEach(function (button) {

        button.addEventListener("click", function (event) {

            // PCでは既存のリンク動作を維持
            if (window.matchMedia(
                "(hover: hover) and (pointer: fine)"
            ).matches) {
                return;
            }

            // タップ時のページ遷移を一旦停止
            event.preventDefault();

            // アニメーション開始
            button.classList.add("is-active");

            // アニメーション完了後にページ遷移
            setTimeout(function () {

                window.location.href = button.href;

            }, 550);

        });

    });

});




/* =========================================
   WORKボタン：タイピングアニメーション
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const button = document.querySelector(".button01");

    if (!button) return;

    // PCのみ実行
    const isPC = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    if (!isPC) return;

    // 新しいSVGの文字パーツを取得
    const typingChars = [
        button.querySelector("#typing-char-1"),
        button.querySelector("#typing-char-2"),
        button.querySelector("#typing-char-3"),
        button.querySelector("#typing-char-4")
    ];

    // 新しいSVGのカーソルグループを取得
    const cursor = button.querySelector(
        "#_x30_6_x5F_TYPING_x5F_CURSOR"
    );

    if (typingChars.some(char => !char) || !cursor) {
        console.log("WORK typing elements not found");
        return;
    }

    let typingTimers = [];

    // タイマーを停止
    function clearTypingTimers() {

        typingTimers.forEach(function (timer) {
            clearTimeout(timer);
        });

        typingTimers = [];

    }

    // 表示をリセット
    function resetTyping() {

        clearTypingTimers();

        typingChars.forEach(function (char) {
            char.classList.remove("is-visible");
        });

        cursor.classList.remove("is-visible");

    }

    // タイピング開始
    function startTyping() {

        resetTyping();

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

    button.addEventListener("mouseenter", startTyping);

    button.addEventListener("mouseleave", resetTyping);

});


/* =========================================
   PROFILEボタン：タイピングアニメーション
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const button = document.querySelector(".button02");

    if (!button) return;

    // PCのみ実行
    const isPC = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    if (!isPC) return;

    // 新しいSVGの文字パーツを取得
    const typingChars = [
        button.querySelector("#typing-char-1"),
        button.querySelector("#typing-char-2"),
        button.querySelector("#typing-char-3"),
        button.querySelector("#typing-char-4")
    ];

    // 新しいSVGのカーソルグループを取得
    const cursor = button.querySelector(
        "#_x30_6_x5F_TYPING_x5F_CURSOR"
    );

    if (typingChars.some(char => !char) || !cursor) {
        console.log("PROFILE typing elements not found");
        return;
    }

    let typingTimers = [];

    // タイマーを停止
    function clearTypingTimers() {

        typingTimers.forEach(function (timer) {
            clearTimeout(timer);
        });

        typingTimers = [];

    }

    // 表示をリセット
    function resetTyping() {

        clearTypingTimers();

        typingChars.forEach(function (char) {
            char.classList.remove("is-visible");
        });

        cursor.classList.remove("is-visible");

    }

    // タイピング開始
    function startTyping() {

        resetTyping();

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

    button.addEventListener("mouseenter", startTyping);

    button.addEventListener("mouseleave", resetTyping);

});
