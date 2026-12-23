/* =========================================
   PROFILE 画面
   レスポンシブ処理
========================================= */

const profilePages =
    document.querySelectorAll(".profile-page");

let currentPage = 0;

let isScrolling = false;


/* =========================================
   画面サイズに合わせて縮尺変更
========================================= */



function resizeProfilePages() {

    const isPC = window.matchMedia("(min-width: 769px)").matches;

    const canvasWidth = isPC ? 1920 : 1440;
    const canvasHeight = isPC ? 1000 : 675;

    const scaleX = isPC
        ? (window.innerWidth * 0.9) / canvasWidth
        : window.innerWidth / canvasWidth;

    const scaleY = isPC
        ? (window.innerHeight * 0.9) / canvasHeight
        : window.innerHeight / canvasHeight;

    const scale = Math.min(scaleX, scaleY);

    profilePages.forEach((page, index) => {

        const moveY = (index - currentPage) * window.innerHeight;

        if (isPC) {
            page.style.transform =
                `translate(-50%, -50%) translateY(${moveY}px) scale(${scale})`;
        } else {
            page.style.transform =
                `translateY(${moveY}px) scale(${scale})`;
        }

        page.style.transformOrigin = "center center";
    });
}

/* =========================================
   初期表示
========================================= */

resizeProfilePages();

/* =========================================
   メインビジュアル カットイン
========================================= */

const mainVisual =
    document.querySelector(".main-visual");

requestAnimationFrame(function () {

    requestAnimationFrame(function () {

        mainVisual.classList.add(
            "is-visible"
        );

    });

});
/* =========================================
   画面切り替え
========================================= */

function changeProfilePage(direction) {

    if (isScrolling) {
        return;
    }

    const nextPage =
        currentPage + direction;

    if (
        nextPage < 0 ||
        nextPage >= profilePages.length
    ) {
        return;
    }

    isScrolling = true;

    currentPage = nextPage;

    resizeProfilePages();


/* =========================================
   PROFILE 画面2
   パラメータバー開始
========================================= */

if (currentPage === 1) {

    const parameterFills =
        document.querySelectorAll(
            ".profile-page02-parameter-fill"
        );

    const parameterWidths = [
        "292px",
        "223px",
        "81px",
        "171px"
    ];


    parameterFills.forEach(
        (parameterFill, index) => {

            /* アニメーションを一旦停止 */

            parameterFill.style.transition =
                "none";


            /* 0pxへリセット */

            parameterFill.style.width =
                "0px";


            /* リセットを反映 */

            parameterFill.offsetWidth;


            /* アニメーションを再設定 */

            parameterFill.style.transition =
                "width 1.5s ease";


            /* 指定位置まで伸ばす */

            parameterFill.style.width =
                parameterWidths[index];

        }
    );

}


    setTimeout(() => {
        isScrolling = false;
    }, 500);
}

/* =========================================
   マウスホイール
========================================= */

window.addEventListener(
    "wheel",
    (event) => {

        if (event.deltaY > 0) {

            /* 下方向 */

            if (currentPage === 0) {

                /* 画面1 → 画面2 */

                changeProfilePage(1);

            } else if (currentPage === 1) {

                /* 画面2 → 画面1 */

                changeProfilePage(-1);

            }

        }

    },
    {
        passive: true
    }
);
/* =========================================
   スマホ スワイプ
========================================= */

let touchStartY = 0;

let touchEndY = 0;


window.addEventListener(
    "touchstart",
    (event) => {

        touchStartY =
            event.touches[0].clientY;

    },
    {
        passive: true
    }
);


window.addEventListener(
    "touchend",
    (event) => {

        touchEndY =
            event.changedTouches[0].clientY;


        const swipeDistance =
            touchEndY - touchStartY;


        /* =================================
           短いタッチは無視
        ================================= */

        if (Math.abs(swipeDistance) < 50) {
            return;
        }


        /* =================================
           上方向スワイプのみ反応
        ================================= */

        if (swipeDistance < 0) {

            /* 画面1 → 画面2 */

            if (currentPage === 0) {

                changeProfilePage(1);

            }


            /* 画面2 → 画面1 */

            else if (currentPage === 1) {

                changeProfilePage(-1);

            }

        }

    },
    {
        passive: true
    }
);
/* =========================================
   ウィンドウサイズ変更
========================================= */

window.addEventListener(
    "resize",
    resizeProfilePages
);






/* =========================================
   PROFILE ボタンアニメーション
========================================= */

const profileButtons =
    document.querySelectorAll(
        ".profile-page .main-visual-button"
    );

profileButtons.forEach((button) => {

    const svgObject =
        button.querySelector(
            ".main-visual-button-svg"
        );

    if (!svgObject) return;

    let typingTimers = [];
    let isAnimating = false;

    /* =====================================
       SVG内の文字・カーソルを取得
    ===================================== */

    function getTypingElements() {

        const svgDocument =
            svgObject.contentDocument;

        if (!svgDocument) return null;

        const svgRoot =
            svgDocument.documentElement;

        const hoverFill =
            svgRoot.querySelector("#hover-fill");

        const topChars = [];
        const bottomChars = [];

        const topCursors = [];
        const bottomCursors = [];

        /* 上段の文字：1～8 */
        for (let i = 1; i <= 8; i++) {

            topChars.push(
                svgRoot.querySelector(
                    `#typing-top-${i}`
                )
            );

        }

        /* 下段の文字：1～9 */
        for (let i = 1; i <= 9; i++) {

            bottomChars.push(
                svgRoot.querySelector(
                    `#typing-bottom-${i}`
                )
            );

        }

        /* 上段のカーソル：1～9 */
        for (let i = 1; i <= 9; i++) {

            topCursors.push(
                svgRoot.querySelector(
                    `#cursor-top-${i}`
                )
            );

        }

        /* 下段のカーソル：1～9 */
        for (let i = 1; i <= 9; i++) {

            bottomCursors.push(
                svgRoot.querySelector(
                    `#cursor-bottom-${i}`
                )
            );

        }

        if (
            topChars.some(el => !el) ||
            bottomChars.some(el => !el) ||
            topCursors.some(el => !el) ||
            bottomCursors.some(el => !el)
        ) {
            return null;
        }

        return {
            svgRoot,
            hoverFill,
            topChars,
            bottomChars,
            topCursors,
            bottomCursors
        };

    }


    /* =====================================
       カーソルをすべて非表示
    ===================================== */

    function hideAllCursors(elements) {

        [
            ...elements.topCursors,
            ...elements.bottomCursors
        ].forEach((cursor) => {

            cursor.classList.remove("is-visible");

        });

    }


    /* =====================================
       カーソルを指定位置に表示
    ===================================== */

    function showCursors(
        elements,
        topIndex,
        bottomIndex
    ) {

        hideAllCursors(elements);

        elements.topCursors[topIndex]
            ?.classList.add("is-visible");

        elements.bottomCursors[bottomIndex]
            ?.classList.add("is-visible");

    }


    /* =====================================
       タイピング演出をリセット
    ===================================== */

    function resetTyping() {

        typingTimers.forEach(clearTimeout);
        typingTimers = [];

        const elements =
            getTypingElements();

        if (!elements) return;

        const {
            svgRoot,
            topChars,
            bottomChars,
            topCursors,
            bottomCursors
        } = elements;

        button.classList.remove("is-active");
        svgRoot.classList.remove("is-active");

        [
            ...topChars,
            ...bottomChars
        ].forEach((char) => {

            char.classList.remove("is-visible");

        });

        [
            ...topCursors,
            ...bottomCursors
        ].forEach((cursor) => {

            cursor.classList.remove("is-visible");

        });

        isAnimating = false;

    }


    /* =====================================
       タイピング演出開始
    ===================================== */

    function startTyping() {

        if (isAnimating) return;

        const elements =
            getTypingElements();

        if (!elements) return;

        const {
            svgRoot,
            topChars,
            bottomChars,
            topCursors,
            bottomCursors
        } = elements;

        isAnimating = true;

        button.classList.add("is-active");
        svgRoot.classList.add("is-active");

        /* 文字をリセット */

        [
            ...topChars,
            ...bottomChars
        ].forEach((char) => {

            char.classList.remove("is-visible");

        });

        /* カーソルをリセット */

        hideAllCursors(elements);

        /* 最初のカーソルを表示 */

        showCursors(elements, 0, 0);

        /* =================================
           タイピング速度
        ================================= */

        const startDelay = 200;
        const characterDelay = 35;

        /* =================================
           上段・下段を同時に表示
        ================================= */

        const maxCharacters =
            Math.max(
                topChars.length,
                bottomChars.length
            );

        for (
            let i = 0;
            i < maxCharacters;
            i++
        ) {

            const timer = setTimeout(() => {

                /* 上段の文字を表示 */

                if (topChars[i]) {

                    topChars[i].classList.add(
                        "is-visible"
                    );

                }

                /* 下段の文字を表示 */

                if (bottomChars[i]) {

                    bottomChars[i].classList.add(
                        "is-visible"
                    );

                }

                /* カーソル位置を更新 */

                const topCursorIndex =
                    Math.min(i + 1, 8);

                const bottomCursorIndex =
                    Math.min(i + 1, 8);

                showCursors(
                    elements,
                    topCursorIndex,
                    bottomCursorIndex
                );

            },
            startDelay + i * characterDelay);

            typingTimers.push(timer);

        }

        /* =================================
           最後のカーソル位置へ移動
        ================================= */

        const finalTimer = setTimeout(() => {

            showCursors(elements, 8, 8);

        },
        startDelay + maxCharacters * characterDelay);

        typingTimers.push(finalTimer);

    }


    /* =====================================
       SVG読み込み後にイベント設定
    ===================================== */

    function setupButton() {

        if (
            button.dataset.animationReady === "true"
        ) {
            return;
        }

        const elements =
            getTypingElements();

        if (!elements) return;

        button.dataset.animationReady = "true";

        const isPC =
            window.matchMedia(
                "(hover: hover) and (pointer: fine)"
            ).matches;

        if (isPC) {

            /* PC：マウスを乗せる */

            button.addEventListener(
                "mouseenter",
                startTyping
            );

            /* PC：マウスを離す */

            button.addEventListener(
                "mouseleave",
                resetTyping
            );

        } else {

            /* スマホ：タップ */

            button.addEventListener(
                "click",
                function (event) {

                    event.preventDefault();

                    startTyping();

                    const animationTime =
                        200 + 9 * 35 + 200;

                    setTimeout(() => {

                        window.location.href =
                            button.href;

                    }, Math.max(900, animationTime));

                }
            );

        }

    }


    /* =====================================
       SVGの読み込みを待つ
    ===================================== */

    svgObject.addEventListener(
        "load",
        setupButton
    );

    /* すでに読み込み済みの場合 */

    if (
        svgObject.contentDocument &&
        svgObject.contentDocument.documentElement
    ) {

        setupButton();

    }

});
