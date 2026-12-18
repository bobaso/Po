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
   HOMEと共通の動作
========================================= */

const profileButtons =
    document.querySelectorAll(
        ".profile-page .main-visual-button"
    );


profileButtons.forEach(function (button) {

    const svgObject =
        button.querySelector(
            ".main-visual-button-svg"
        );

    if (!svgObject) return;


    let svgRoot = null;

    let typingTimers = [];

    let navigationTimer = null;


    /* =====================================
       SVG内部の要素を取得
    ===================================== */

    function setupButtonAnimation() {

        const svgDocument =
            svgObject.contentDocument;

        if (!svgDocument) return;

        svgRoot =
            svgDocument.documentElement;

        if (!svgRoot) return;

        /* 二重初期化を防止 */

        if (button.dataset.animationReady === "true") {
            return;
        }

        button.dataset.animationReady = "true";


        /* =================================
           タイピング文字・カーソル取得
        ================================= */

        const typingChars = [];

        const typingCursors = [];

        for (let i = 1; i <= 4; i++) {

            typingChars.push(
                svgDocument.getElementById(
                    "typing-char-" + i
                )
            );

            typingCursors.push(
                svgDocument.getElementById(
                    "typing-cursor-" + i
                )
            );

        }


        /* =================================
           アニメーションリセット
        ================================= */

        function resetTyping() {

            typingTimers.forEach(function (timer) {
                clearTimeout(timer);
            });

            typingTimers = [];


            clearTimeout(navigationTimer);


            svgRoot.classList.remove(
                "is-active"
            );


            typingChars.forEach(function (char) {

                if (char) {
                    char.classList.remove(
                        "is-visible"
                    );
                }

            });


            typingCursors.forEach(function (cursor) {

                if (cursor) {
                    cursor.classList.remove(
                        "is-visible"
                    );
                }

            });

        }


        /* =================================
           タイピング開始
        ================================= */

        function startTyping() {

            resetTyping();


            /* SVG全体をアクティブにする */

            svgRoot.classList.add(
                "is-active"
            );


            const startDelay = 200;

            const characterDelay = 180;


            typingChars.forEach(function (char, index) {

                const timer = setTimeout(function () {

                    /* 文字を表示 */

                    if (char) {
                        char.classList.add(
                            "is-visible"
                        );
                    }


                    /* カーソルを切り替える */

                    typingCursors.forEach(
                        function (cursor) {

                            if (cursor) {
                                cursor.classList.remove(
                                    "is-visible"
                                );
                            }

                        }
                    );


                    if (typingCursors[index]) {

                        typingCursors[index].classList.add(
                            "is-visible"
                        );

                    }

                }, startDelay + characterDelay * index);


                typingTimers.push(timer);

            });

        }


        /* =================================
           PC版：マウスホバー
        ================================= */

        button.addEventListener(
            "mouseenter",
            function () {

                const isPC =
                    window.matchMedia(
                        "(hover: hover) and (pointer: fine)"
                    ).matches;

                if (!isPC) return;

                startTyping();

            }
        );


        button.addEventListener(
            "mouseleave",
            function () {

                const isPC =
                    window.matchMedia(
                        "(hover: hover) and (pointer: fine)"
                    ).matches;

                if (!isPC) return;

                resetTyping();

            }
        );


        /* =================================
           スマホ版：タップ
        ================================= */

        button.addEventListener(
            "click",
            function (event) {

                const isPC =
                    window.matchMedia(
                        "(hover: hover) and (pointer: fine)"
                    ).matches;

                if (isPC) return;


                event.preventDefault();


                startTyping();


                navigationTimer = setTimeout(
                    function () {

                        window.location.href =
                            button.href;

                    },
                    900
                );

            }
        );

    }


    /* =====================================
       SVG読み込み完了後に初期化
    ===================================== */

    svgObject.addEventListener(
        "load",
        setupButtonAnimation
    );


    /* 読み込み済みの場合にも対応 */

    setupButtonAnimation();

});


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

    /* SVG内の要素を取得 */
    function getTypingElements() {

        const svgDocument =
            svgObject.contentDocument;

        if (!svgDocument) return null;

        const svgRoot =
            svgDocument.documentElement;

        const typingGroup =
            svgRoot.querySelector(
                "#_x30_5_x5F_TYPING_x5F_TEXT"
            );

        const cursorGroup =
            svgRoot.querySelector(
                "#_x30_6_x5F_TYPING_x5F_CURSOR"
            );

        if (!typingGroup || !cursorGroup) {
            return null;
        }

        const chars =
            Array.from(
                typingGroup.querySelectorAll("path")
            );

        const cursors =
            Array.from(
                cursorGroup.querySelectorAll("rect")
            );

        return {
            svgRoot,
            chars,
            cursors
        };
    }


    /* タイピング演出をリセット */
    function resetTyping() {

        typingTimers.forEach(clearTimeout);
        typingTimers = [];

        const elements =
            getTypingElements();

        if (!elements) return;

        const {
            svgRoot,
            chars,
            cursors
        } = elements;

        button.classList.remove("is-active");
        svgRoot.classList.remove("is-active");

        chars.forEach((char) => {
            char.classList.remove("is-visible");
        });

        cursors.forEach((cursor) => {
            cursor.classList.remove("is-visible");
        });

        isAnimating = false;
    }


    /* タイピング演出開始 */
    function startTyping() {

        if (isAnimating) return;

        const elements =
            getTypingElements();

        if (!elements) return;

        const {
            svgRoot,
            chars,
            cursors
        } = elements;

        if (chars.length === 0) return;

        isAnimating = true;

        button.classList.add("is-active");
        svgRoot.classList.add("is-active");

        chars.forEach((char) => {
            char.classList.remove("is-visible");
        });

        cursors.forEach((cursor) => {
            cursor.classList.remove("is-visible");
        });

        /* HOW TO MAKEは18文字なので短い間隔にする */
        const startDelay = 200;

        const characterDelay =
            chars.length > 4 ? 35 : 180;

        /* HOW TO MAKEのカーソルは全体を点滅 */
        if (cursors.length > 4) {

            cursors.forEach((cursor) => {
                cursor.classList.add("is-visible");
            });

        }

        /* 文字を順番に表示 */
        chars.forEach((char, index) => {

            const timer = setTimeout(() => {

                char.classList.add("is-visible");

                /* WORK・PROFILEのカーソル */
                if (cursors.length <= 4 && cursors[index]) {

                    cursors[index].classList.add(
                        "is-visible"
                    );

                }

            }, startDelay + index * characterDelay);

            typingTimers.push(timer);

        });
    }


    /* SVG読み込み後にイベント設定 */
    function setupButton() {

        if (button.dataset.animationReady === "true") {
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

                    const elements =
                        getTypingElements();

                    const characterCount =
                        elements ? elements.chars.length : 0;

                    const characterDelay =
                        characterCount > 4 ? 35 : 180;

                    const animationTime =
                        200 +
                        Math.max(0, characterCount - 1) *
                        characterDelay +
                        200;

                    setTimeout(() => {
                        window.location.href =
                            button.href;
                    }, Math.max(900, animationTime));

                }
            );

        }
    }


    /* SVGの読み込みを待つ */
    svgObject.addEventListener(
        "load",
        setupButton
    );

    /* すでに読み込み済みの場合 */
    if (svgObject.contentDocument &&
        svgObject.contentDocument.documentElement) {

        setupButton();

    }

});

