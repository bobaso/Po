/* =========================================
   PROFILE 画面
   レスポンシブ処理
========================================= */

const profilePages =
    document.querySelectorAll(".profile-page");

let currentPage = 0;

let isScrolling = false;

/* パラメータバーのカウントアップ管理 */
let parameterAnimationFrame = null;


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
   パラメータバーアニメーション
========================================= */

if (currentPage === 1) {

    const parameterObjects =
        document.querySelectorAll(
            ".profile-page02-parameter-svg"
        );

    const parameterNumbers =
        document.querySelectorAll(
            ".profile-page02-parameter-number"
        );

    const targetPercents = [
        80,
        45,
        30,
        40
    ];

    const animationDuration = 1000;
/* =========================================
   数字の配置をSVGの表示サイズに合わせる
========================================= */

parameterObjects.forEach((object, index) => {

    const number = parameterNumbers[index];

    if (!object || !number) return;

    function updateNumberPosition() {

        const svgRect = object.getBoundingClientRect();
        const parentRect = object.parentElement.getBoundingClientRect();

        const scale = object.parentElement.offsetWidth > 0
            ? parentRect.width / object.parentElement.offsetWidth
            : 1;

        number.style.width = `${svgRect.width / scale}px`;
        number.style.left = `${(svgRect.left - parentRect.left) / scale}px`;
        number.style.top = `${(svgRect.bottom - parentRect.top) / scale + 5}px`;
    }

    updateNumberPosition();

    if (!object.dataset.numberPositionReady) {
        object.addEventListener("load", updateNumberPosition);
        object.dataset.numberPositionReady = "true";
    }

});
    if (parameterAnimationFrame !== null) {
        cancelAnimationFrame(parameterAnimationFrame);
        parameterAnimationFrame = null;
    }

    function waitForSvg(object) {
        if (
            object.contentDocument &&
            object.contentDocument.documentElement
        ) {
            return Promise.resolve(object.contentDocument);
        }

        return new Promise((resolve) => {
            const timer = setTimeout(() => {
                resolve(null);
            }, 5000);

            object.addEventListener("load", () => {
                clearTimeout(timer);
                resolve(object.contentDocument);
            }, { once: true });

            object.addEventListener("error", () => {
                clearTimeout(timer);
                resolve(null);
            }, { once: true });
        });
    }

    async function startParameterAnimation() {

        const svgDocuments = await Promise.all(
            Array.from(parameterObjects).map(waitForSvg)
        );

        if (currentPage !== 1) return;

        const stripeGroups = svgDocuments.map((svgDocument) => {

            if (!svgDocument) return null;

            const polygons = Array.from(
                svgDocument.querySelectorAll("polygon.st1")
            );

            // 各ストライプの中心位置を取得
            const sortedPolygons = polygons.map((polygon) => {

                const points = polygon
                    .getAttribute("points")
                    .trim()
                    .split(/[\s,]+/)
                    .map(Number);

                const xPositions = [];

                for (let i = 0; i < points.length; i += 2) {
                    xPositions.push(points[i]);
                }

                const centerX =
                    xPositions.reduce((sum, x) => sum + x, 0) /
                    xPositions.length;

                polygon.style.opacity = "0";

                return {
                    polygon,
                    centerX
                };

            });

            // 左から右の順番に並べる
            sortedPolygons.sort(
                (a, b) => a.centerX - b.centerX
            );

            return sortedPolygons;
        });

        if (
            stripeGroups.length !== 4 ||
            stripeGroups.some(group => !group || group.length === 0)
        ) {
            console.error(
                "ストライプの取得に失敗しました。",
                stripeGroups
            );
            return;
        }

        // 表示するストライプだけを抽出
        const targetStripes = stripeGroups.map(
            (stripes, index) => {

                const targetWidth =
                    1375.57 * targetPercents[index] / 100;

                return stripes.filter(
                    stripe => stripe.centerX <= targetWidth
                );
            }
        );

        parameterNumbers.forEach((number) => {
            number.textContent = "0%";
        });
parameterNumbers.forEach((number) => {
    number.style.display = "block";
    number.style.visibility = "visible";
    number.style.opacity = "1";
});
       
        const startTime = performance.now();

        function animateParameters(currentTime) {

            if (currentPage !== 1) {
                parameterAnimationFrame = null;
                return;
            }

            const elapsedTime = currentTime - startTime;

            const progress = Math.min(
                elapsedTime / animationDuration,
                1
            );

            targetStripes.forEach((stripes, index) => {

                // 経過時間に応じて表示する本数を決める
                const visibleCount = Math.floor(
                    stripes.length * progress
                );

                stripes.forEach((stripe, stripeIndex) => {

                    stripe.polygon.style.opacity =
                        stripeIndex < visibleCount ? "1" : "0";

                });

                // 数字も同じ速度でカウントアップ
                const currentPercent = Math.floor(
                    targetPercents[index] * progress
                );

                if (parameterNumbers[index]) {
                    parameterNumbers[index].textContent =
                        `${currentPercent}%`;
                }

            });

            if (progress < 1) {

                parameterAnimationFrame =
                    requestAnimationFrame(animateParameters);

            } else {

                targetStripes.forEach((stripes) => {
                    stripes.forEach((stripe) => {
                        stripe.polygon.style.opacity = "1";
                    });
                });

                parameterNumbers.forEach((number, index) => {
                    number.textContent =
                        `${targetPercents[index]}%`;
                });

                parameterAnimationFrame = null;
            }
        }

        parameterAnimationFrame =
            requestAnimationFrame(animateParameters);
    }

    startParameterAnimation();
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

    const svgObject = button.querySelector(
        ".main-visual-button-svg"
    );

    if (!svgObject) return;

    let typingTimers = [];
    let isAnimating = false;


    /* =========================================
       SVG内のアニメーション要素を取得
    ========================================= */

    function getTypingElements() {

        const svgDocument = svgObject.contentDocument;

        if (!svgDocument) return null;

        const svgRoot = svgDocument.documentElement;

        let topChars = [];
        let bottomChars = [];
        let topCursors = [];
        let bottomCursors = [];

        /* ボタン03：HOW TO MAKE */

        if (button.classList.contains("images-button03")) {

            for (let i = 1; i <= 8; i++) {
                topChars.push(
                    svgRoot.querySelector(`#typing-top-${i}`)
                );
            }

            for (let i = 1; i <= 9; i++) {
                bottomChars.push(
                    svgRoot.querySelector(`#typing-bottom-${i}`)
                );
            }

            for (let i = 1; i <= 9; i++) {
                topCursors.push(
                    svgRoot.querySelector(`#cursor-top-${i}`)
                );
            }

            for (let i = 1; i <= 9; i++) {
                bottomCursors.push(
                    svgRoot.querySelector(`#cursor-bottom-${i}`)
                );
            }

        } else {

            /* ボタン01・02：WORK / PROFILE */

            for (let i = 1; i <= 4; i++) {
                topChars.push(
                    svgRoot.querySelector(`#typing-char-${i}`)
                );

                topCursors.push(
                    svgRoot.querySelector(`#typing-cursor-${i}`)
                );
            }
        }

        const allChars = [
            ...topChars,
            ...bottomChars
        ];

        const allCursors = [
            ...topCursors,
            ...bottomCursors
        ];

        if (
            allChars.some(el => !el) ||
            allCursors.some(el => !el)
        ) {
            return null;
        }

        return {
            svgRoot,
            topChars,
            bottomChars,
            topCursors,
            bottomCursors,
            allChars,
            allCursors
        };
    }


    /* =========================================
       カーソル表示
    ========================================= */

    function hideAllCursors(elements) {

        elements.allCursors.forEach(cursor => {
            cursor.classList.remove("is-visible");
        });
    }


    function showCursors(elements, topIndex, bottomIndex) {

        hideAllCursors(elements);

        if (elements.topCursors[topIndex]) {
            elements.topCursors[topIndex].classList.add("is-visible");
        }

        if (elements.bottomCursors[bottomIndex]) {
            elements.bottomCursors[bottomIndex].classList.add("is-visible");
        }
    }


    /* =========================================
       アニメーションリセット
    ========================================= */

    function resetTyping() {

        typingTimers.forEach(timer => {
            clearTimeout(timer);
        });

        typingTimers = [];

        const elements = getTypingElements();

        if (!elements) return;

        button.classList.remove("is-active");
        elements.svgRoot.classList.remove("is-active");

        elements.allChars.forEach(char => {
            char.classList.remove("is-visible");
        });

        hideAllCursors(elements);

        isAnimating = false;
    }


    /* =========================================
       タイピングアニメーション
    ========================================= */

    function startTyping() {

        if (isAnimating) return;

        const elements = getTypingElements();

        if (!elements) return;

        isAnimating = true;

        const {
            svgRoot,
            topChars,
            bottomChars,
            topCursors,
            bottomCursors
        } = elements;

        button.classList.add("is-active");
        svgRoot.classList.add("is-active");

        elements.allChars.forEach(char => {
            char.classList.remove("is-visible");
        });

        hideAllCursors(elements);

        /* 最初のカーソル位置 */

        showCursors(elements, 0, 0);

        const startDelay = 200;
        const characterDelay = 180;

        const maxCharacters = Math.max(
            topChars.length,
            bottomChars.length
        );

        
/* 文字を順番に表示 */

for (let i = 0; i < maxCharacters; i++) {

    /* 文字の表示 */

    const charTimer = setTimeout(() => {

        if (topChars[i]) {
            topChars[i].classList.add("is-visible");
        }

        if (bottomChars[i]) {
            bottomChars[i].classList.add("is-visible");
        }

    }, startDelay + i * characterDelay);

    typingTimers.push(charTimer);


    /* カーソルの移動 */

    const cursorTimer = setTimeout(() => {

        const topCursorIndex = Math.min(
            i + 1,
            topCursors.length - 1
        );

        const bottomCursorIndex = Math.min(
            i + 1,
            bottomCursors.length - 1
        );

        showCursors(
            elements,
            topCursorIndex,
            bottomCursorIndex
        );

    }, startDelay + i * characterDelay + 120);

    typingTimers.push(cursorTimer);
}

    }


    /* =========================================
       ボタンイベント設定
    ========================================= */

    function setupButton() {

        if (button.dataset.animationReady === "true") {
            return;
        }

        const elements = getTypingElements();

        if (!elements) return;

        button.dataset.animationReady = "true";

        const isPC = window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        ).matches;

        if (isPC) {

            button.addEventListener("mouseenter", startTyping);

            button.addEventListener("mouseleave", resetTyping);

        } else {

            button.addEventListener("click", function(event) {

                event.preventDefault();

                startTyping();

                const animationTime =
                    200 + 9 * 35 + 200;

                setTimeout(() => {
                    window.location.href = button.href;
                }, Math.max(900, animationTime));

            });
        }
    }


    /* =========================================
       SVG読み込み完了後にイベント設定
    ========================================= */

    svgObject.addEventListener("load", setupButton);

    if (
        svgObject.contentDocument &&
        svgObject.contentDocument.documentElement
    ) {
        setupButton();
    }

});
