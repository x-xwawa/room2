
"use strict";

document.addEventListener("DOMContentLoaded", () => {

  /* =========================================
     基本設定
  ========================================= */

  const SETTINGS = {

    // 読み込み時間
    loadingTime: 1800,

    // キャンセル時の暗転時間
    cancelTime: 900,

    // 白フェードの時間
    fadeTime: 350,

    // PC版とスマホ版の境界
    mobileWidth: 767,

    // pixivのリンク先
    pixivUrl: "https://www.pixiv.net/users/85762619"

  };


  /* =========================================
     HTMLの要素を取得
  ========================================= */

  const startup = document.querySelector(
    ".startup-backdrop"
  );

  const progressFill = document.querySelector(
    ".progress-fill"
  );

  const startupButton = startup?.querySelector(
    ".startup-actions button"
  );

  const pixivModal = document.querySelector(
    "#pixiv-modal, #pixivModal"
  ) || document.querySelector(
    ".pixiv-modal-body"
  )?.closest(".modal-backdrop");

  const darkLoading = document.querySelector(
    ".dark-loading"
  );

  const fadeLayer = document.querySelector(
    ".fade-layer"
  );

  const mainPage = document.querySelector(
    ".main-page"
  );

  const sidebar = document.querySelector(
    ".pc-sidebar"
  );

    /* =========================================
     虹色の文字を途切れずに流す
  ========================================= */

  /* =========================================
     Firebase：訪問者カウンター
  ========================================= */

  async function updateVisitorCount() {

    const counterKey = "room2-visitor-counted";

    // カウンターの数字をすべて更新する
    function displayCount(count) {

      const number = String(count).padStart(8, "0");

      document.querySelectorAll(
        ".visitor-marquee .rainbow-text"
      ).forEach(element => {

        element.textContent =
          "YOU ARE VISITOR NO." + number;

      });

      updateMarquees();

    }

    try {

      const { initializeApp } = await import(
        "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js"
      );

      const {
        getAuth,
        signInAnonymously
      } = await import(
        "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js"
      );

      const {
        getDatabase,
        ref,
        get,
        runTransaction
      } = await import(
        "https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js"
      );

      const firebaseConfig = {

        apiKey: "AIzaSyBiNmclT8_fl5CCrI6dxTExt3YoH0v0ffE",

        authDomain: "room2-counter.firebaseapp.com",

        databaseURL: "https://room2-counter-default-rtdb.asia-southeast1.firebasedatabase.app",

        projectId: "room2-counter",

        storageBucket: "room2-counter.firebasestorage.app",

        messagingSenderId: "259716212569",

        appId: "1:259716212569:web:ea4842eae57f81b470ce48"

      };

      const app = initializeApp(firebaseConfig);

      const database = getDatabase(app);

      const counterRef = ref(database, "visitorCount");

      // 同じタブでは重複して数えない
      if (readStorage(counterKey) === "yes") {

        const snapshot = await get(counterRef);

        displayCount(snapshot.val() ?? 0);

        return;

      }

      // 訪問者を匿名で認証する
      const auth = getAuth(app);

      await auth.authStateReady();

      if (!auth.currentUser) {

        await signInAnonymously(auth);

      }

      // 訪問者数を1増やす
      const result = await runTransaction(
        counterRef,
        current => (current ?? 0) + 1,
        { applyLocally: false }
      );

      if (result.committed) {

        writeStorage(counterKey, "yes");

        displayCount(result.snapshot.val());

      }

    } catch (error) {

      console.error(
        "訪問者カウンターの取得に失敗しました",
        error
      );

      document.querySelectorAll(
        ".visitor-marquee .rainbow-text"
      ).forEach(element => {

        element.textContent =
          "YOU ARE VISITOR NO.--------";

      });

      updateMarquees();

    }

  }

  function updateMarquees() {

    document.querySelectorAll(".marquee").forEach(marquee => {

      const track = marquee.querySelector(".marquee-track");

      if (!track) return;

      const original = track.querySelector(".rainbow-text");

      if (!original) return;

      const textWidth = original.getBoundingClientRect().width;

      if (textWidth <= 0) return;

      const count = Math.max(
        2,
        Math.ceil(marquee.clientWidth / textWidth) + 1
      );

      const total = count * 2;

      if (track.children.length === total) return;

     while (track.firstChild) {
  track.removeChild(track.firstChild);
}

track.appendChild(original); 

      for (let i = 1; i < total; i++) {

        const clone = original.cloneNode(true);

        clone.setAttribute("aria-hidden", "true");

        track.appendChild(clone);

      }

    });

  }

   // 虹色の文字の処理
  function safeUpdateMarquees() {
    try {
      updateMarquees();
    } catch (error) {
      console.error("Marquee error:", error);
    }
  }

  safeUpdateMarquees();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(safeUpdateMarquees);
  }

  window.addEventListener("resize", safeUpdateMarquees);

  // 訪問者カウンター
  updateVisitorCount();

  /* =========================================
     スマホ判定
  ========================================= */

  function isMobile() {

    return window.matchMedia(
      `(max-width: ${SETTINGS.mobileWidth}px)`
    ).matches;

  }


  /* =========================================
     閲覧状態の保存
  ========================================= */

  function readStorage(key) {

    try {

      return sessionStorage.getItem(key);

    } catch {

      return null;

    }

  }


  function writeStorage(key, value) {

    try {

      sessionStorage.setItem(key, value);

    } catch {

      // 保存できない場合も動作を続ける

    }

  }


  /* =========================================
     スクロールの制御
  ========================================= */

  function updateScrollLock() {

    const locked = Boolean(

      (startup && !startup.hidden) ||

      (pixivModal && !pixivModal.hidden) ||

      (darkLoading && !darkLoading.hidden) ||

      (fadeLayer && !fadeLayer.hidden)

    );

    document.body.style.overflowY =
      locked ? "hidden" : "";

    if (mainPage) {

      mainPage.inert = locked;

    }

    if (sidebar) {

      sidebar.inert = locked;

    }

  }


  /* =========================================
     ホーム画面を表示する
  ========================================= */

  let startupFrame = 0;

  let startupTimer = 0;


  function enterHome() {

    cancelAnimationFrame(startupFrame);

    clearTimeout(startupTimer);

    if (startup) {

      startup.hidden = true;

      startup.setAttribute(
        "aria-hidden", "true"
      );

    }

    writeStorage("room2-entered", "yes");

    updateScrollLock();

  }


  /* =========================================
     最初の読み込みウィンドウ

     バーが100%になったら
     自動でホーム画面を表示する
  ========================================= */

  function showStartup() {

    if (!startup) return;

    startup.hidden = false;

    startup.setAttribute(
      "aria-hidden", "false"
    );

    updateScrollLock();

    if (startupButton) {

      startupButton.disabled = false;

    }

    if (progressFill) {

      progressFill.style.width = "0%";

    }

    const startTime = performance.now();


    function animateProgress(now) {

      if (startup.hidden) return;

      const elapsed = now - startTime;

      const progress = Math.min(
        elapsed / SETTINGS.loadingTime,
        1
      );

      const percent = Math.round(
        progress * 100
      );

      if (progressFill) {

        progressFill.style.width =
          percent + "%";

        progressFill.parentElement?.setAttribute(
          "aria-valuenow",
          String(percent)
        );

      }

      if (progress < 1) {

        startupFrame = requestAnimationFrame(
          animateProgress
        );

      } else {

        // 右端まで進んだ状態を少し表示して
        // 自動でホーム画面へ移動

        startupTimer = setTimeout(
          enterHome,
          100
        );

      }

    }

    startupFrame = requestAnimationFrame(
      animateProgress
    );

  }


  /* =========================================
     読み込みをキャンセルしたとき

     暗転とぐるぐるの演出を表示する
  ========================================= */

  function cancelStartup() {

    if (!startup || startup.hidden) return;

    cancelAnimationFrame(startupFrame);

    clearTimeout(startupTimer);

    startup.hidden = true;

    startup.setAttribute(
      "aria-hidden", "true"
    );

    if (darkLoading) {

      darkLoading.hidden = false;

    }

    updateScrollLock();

    setTimeout(() => {

      if (darkLoading) {

        darkLoading.hidden = true;

      }

      enterHome();

    }, SETTINGS.cancelTime);

  }


  /* キャンセルボタン */

  startupButton?.addEventListener(
    "click",
    cancelStartup
  );


  /* 右上の四角いボタン */

  startup?.querySelector(
    ".window-close"
  )?.addEventListener(
    "click",
    cancelStartup
  );


  /* =========================================
     最初に表示するかどうかの判定
  ========================================= */

  const navigation = performance
    .getEntriesByType("navigation")[0];

  const navigationType = navigation?.type;

  const alreadyEntered =
    readStorage("room2-entered") === "yes";

  const returningInsideSite =
    document.referrer.startsWith(
      new URL("pages/", document.baseURI).href
    );


  /* =========================================
     制作中の個別ページへの移動を停止
  ========================================= */

  function isUnfinishedLink(link) {

    if (!link?.href) return false;

    const pathname = new URL(
      link.href,
      document.baseURI
    ).pathname;

    return (

      pathname.endsWith("/pages/nail.html") ||

      pathname.endsWith("/pages/omikuji.html")

    );

  }


  document.querySelectorAll(
    "a[href]"
  ).forEach(link => {

    if (isUnfinishedLink(link)) {

      link.addEventListener("click", event => {

        event.preventDefault();

      });

      link.setAttribute(
        "aria-disabled", "true"
      );

    }

  });


  /* =========================================
     スマホ版の訪問済みリンク
  ========================================= */

  const visitedKey = "room2-visited-links";

  let visitedLinks = new Set();


  if (navigationType === "reload") {

    writeStorage(visitedKey, "[]");

  }


  try {

    const savedLinks = JSON.parse(
      readStorage(visitedKey) || "[]"
    );

    if (Array.isArray(savedLinks)) {

      visitedLinks = new Set(savedLinks);

    }

  } catch {

    visitedLinks = new Set();

  }


  const siteLinks = Array.from(

    document.querySelectorAll(

      ".site-link[href], " +
      ".message-text a[href], " +
      ".odaibako-button[href], " +
      ".profile-links a[href], " +
      ".omikuji-button[href], " +
      ".mail-link[href]"

    )

  );


  function updateVisitedColors() {

    siteLinks.forEach(link => {

      const visited =
        visitedLinks.has(link.href);

      link.classList.toggle(

        "is-visited",

        isMobile() && visited

      );

    });

  }


  function rememberLink(link) {

    if (!isMobile()) return;

    if (!link?.href) return;

    visitedLinks.add(link.href);

    writeStorage(

      visitedKey,

      JSON.stringify(
        Array.from(visitedLinks)
      )

    );

    updateVisitedColors();

  }


  siteLinks.forEach(link => {

    link.addEventListener("click", () => {

      // pixivは確認後に記録する

      if (
        link.href.includes("pixiv.net/users/")
      ) return;

      rememberLink(link);

    });

  });


  updateVisitedColors();


  /* =========================================
     pixivの確認ウィンドウ
  ========================================= */

  let selectedPixivLink = null;

  let modalBusy = false;


  function openPixivModal(link) {

    if (!pixivModal || modalBusy) return;

    selectedPixivLink = link;

    pixivModal.hidden = false;

    updateScrollLock();

  }


  function closePixivModal() {

    if (pixivModal) {

      pixivModal.hidden = true;

    }

    updateScrollLock();

  }


  const pixivLinks = document.querySelectorAll(

    'a[href*="pixiv.net/users/"], ' +
    'a[data-modal="pixiv"], ' +
    '.pixiv-link'

  );


  pixivLinks.forEach(link => {

    link.addEventListener("click", event => {

      if (!pixivModal) return;

      event.preventDefault();

      openPixivModal(link);

    });

  });


  /* =========================================
     pixiv：キャンセルしたとき
  ========================================= */

  function cancelPixiv() {

    if (modalBusy) return;

    modalBusy = true;

    closePixivModal();

    if (darkLoading) {

      darkLoading.hidden = false;

    }

    updateScrollLock();

    setTimeout(() => {

      if (darkLoading) {

        darkLoading.hidden = true;

      }

      modalBusy = false;

      selectedPixivLink = null;

      updateScrollLock();

    }, SETTINGS.cancelTime);

  }


  /* =========================================
     pixiv：すすむを押したとき
  ========================================= */

  function confirmPixiv() {

    if (modalBusy) return;

    modalBusy = true;

    rememberLink(selectedPixivLink);

    const destination = SETTINGS.pixivUrl;

    closePixivModal();

    // pixivを別のタブで開く

    window.open(
      destination,
      "_blank",
      "noopener,noreferrer"
    );

    if (fadeLayer) {

      fadeLayer.hidden = false;

    }

    updateScrollLock();

    setTimeout(() => {

      if (fadeLayer) {

        fadeLayer.hidden = true;

      }

      modalBusy = false;

      selectedPixivLink = null;

      updateScrollLock();

    }, SETTINGS.fadeTime);

  }


  /* =========================================
     pixivの各ボタンを接続
  ========================================= */

  if (pixivModal) {

    const actionButtons = Array.from(

      pixivModal.querySelectorAll(
        ".modal-actions button"
      )

    );


    const confirmButton =

      pixivModal.querySelector(

        ".primary-button, " +
        ".modal-ok, " +
        '[data-action="confirm"]'

      ) ||

      actionButtons.find(button =>

        /^(OK|はい|開く|進む|すすむ|見る)$/i.test(
          button.textContent.trim()
        )

      ) ||

      actionButtons[actionButtons.length - 1];


    const cancelButton =

      pixivModal.querySelector(

        ".modal-cancel, " +
        '[data-action="cancel"]'

      ) ||

      actionButtons.find(
        button => button !== confirmButton
      );


    confirmButton?.addEventListener(
      "click",
      confirmPixiv
    );

    cancelButton?.addEventListener(
      "click",
      cancelPixiv
    );


    pixivModal.querySelectorAll(
      ".window-close"
    ).forEach(button => {

      button.addEventListener(
        "click",
        cancelPixiv
      );

    });

  }


  /* Escapeキーでも閉じられる */

  document.addEventListener(
    "keydown",
    event => {

      if (event.key !== "Escape") return;

      if (pixivModal && !pixivModal.hidden) {

        cancelPixiv();

      } else if (startup && !startup.hidden) {

        cancelStartup();

      }

    }
  );


  /* =========================================
     ドラッグできるウィンドウ

     PC：マウス
     スマホ：指
  ========================================= */

    /* =========================================
     Error!・Triviaのランダムメッセージ
  ========================================= */

  const errorMessages = [

    {
      text: "もっとカルシウムを摂ろう",
      emoji: "emousa14.gif"
    },

    {
      text: "タンパク質がたりてない！",
      emoji: "emousa7.gif"
    },

    {
      text: "さむいね。あったかくしようね",
      emoji: "emousa26.gif"
    },

    {
      text: "そのイライラ、鉄分不足なのかも",
      emoji: "emousa25.gif"
    }

  ];


  const triviaMessages = [

    {
      text: "タコの心臓は3つある",
      emoji: ""
    },

    {
      text: "ゴリラはB型が多いらしい",
      emoji: "emousa24.gif"
    },

    {
      text: "ウォンバットのうんちは四角いらしい",
      emoji: "emousa5.gif"
    },

    {
      text: "ジャガイモとトマトはナス科なんだって",
      emoji: "emousa17.gif"
    }

  ];


  // ランダムで文章と絵文字を選ぶ

  function setRandomMessage(windowId, messages) {

    const body = document.querySelector(
      "#" + windowId + " .floating-window-body"
    );

    if (!body) return;

    const selected = messages[
      Math.floor(Math.random() * messages.length)
    ];

    body.textContent = selected.text;

    if (selected.emoji) {

      const image = document.createElement("img");

      image.className = "emoji";

      image.src =
        "images/emoji/" + selected.emoji;

      image.alt = "";

      body.appendChild(
        document.createTextNode(" ")
      );

      body.appendChild(image);

    }

  }


  // それぞれのウィンドウに反映する

  setRandomMessage("error-window", errorMessages);

  setRandomMessage("trivia-window", triviaMessages);

  const floatingWindows =
    document.querySelectorAll(
      ".floating-window"
    );

  let topZIndex = 5;


  floatingWindows.forEach(windowElement => {

    const handle = windowElement.querySelector(
      ".drag-handle, .window-titlebar"
    );

    const closeButton = windowElement.querySelector(
      ".window-close"
    );


    /* 右上のボタンで閉じる */

    closeButton?.addEventListener(
      "click",
      event => {

        event.stopPropagation();

        windowElement.hidden = true;

      }
    );


    if (!handle) return;


    handle.style.touchAction = "none";

    handle.style.cursor = "grab";


    let dragging = false;

    let startX = 0;

    let startY = 0;

    let originalLeft = 0;

    let originalTop = 0;


    /* ドラッグ開始 */

    handle.addEventListener(
      "pointerdown",
      event => {

        if (
          event.target.closest("button, a")
        ) return;

        if (event.button !== 0) return;

        event.preventDefault();

        const parent =
          windowElement.offsetParent;

        if (!parent) return;

        const windowRect =
          windowElement.getBoundingClientRect();

        const parentRect =
          parent.getBoundingClientRect();


        originalLeft =

          windowRect.left -
          parentRect.left -
          parent.clientLeft +
          parent.scrollLeft;


        originalTop =

          windowRect.top -
          parentRect.top -
          parent.clientTop +
          parent.scrollTop;


        startX = event.clientX;

        startY = event.clientY;


        windowElement.style.left =
          originalLeft + "px";

        windowElement.style.top =
          originalTop + "px";

        windowElement.style.right = "auto";

        windowElement.style.bottom = "auto";


        topZIndex += 1;

        windowElement.style.zIndex =
          String(topZIndex);


        dragging = true;

        windowElement.classList.add(
          "is-dragging"
        );

        handle.setPointerCapture(
          event.pointerId
        );

      }
    );


    /* ドラッグ中 */

    handle.addEventListener(
      "pointermove",
      event => {

        if (!dragging) return;

        const parent =
          windowElement.offsetParent;

        if (!parent) return;


        let nextLeft =

          originalLeft +
          event.clientX -
          startX;


        let nextTop =

          originalTop +
          event.clientY -
          startY;


        // 完全に画面外へ消えないようにする

        const visibleWidth = 40;

        const minLeft =

          -windowElement.offsetWidth +
          visibleWidth;


        const maxLeft =

          parent.clientWidth -
          visibleWidth;


        const maxTop =

          Math.max(
            0,
            parent.clientHeight - 30
          );


        nextLeft = Math.max(

          minLeft,

          Math.min(maxLeft, nextLeft)

        );


        nextTop = Math.max(

          0,

          Math.min(maxTop, nextTop)

        );


        windowElement.style.left =
          nextLeft + "px";

        windowElement.style.top =
          nextTop + "px";

      }
    );


    /* ドラッグ終了 */

    function stopDragging() {

      dragging = false;

      windowElement.classList.remove(
        "is-dragging"
      );

    }


    handle.addEventListener(
      "pointerup",
      stopDragging
    );

    handle.addEventListener(
      "pointercancel",
      stopDragging
    );

    handle.addEventListener(
      "lostpointercapture",
      stopDragging
    );

  });


  /* =========================================
     PC・スマホのメールリンク
  ========================================= */

  const mailLinks = Array.from(

    document.querySelectorAll(
      "a.mail-link"
    )

  );


  const configuredMail = mailLinks.find(link => {

    const href = link.getAttribute("href") || "";

    return (

      href.startsWith("mailto:") &&

      href.length > 7

    );

  });


  if (configuredMail) {

    mailLinks.forEach(link => {

      link.href = configuredMail.href;

    });

  }


  /* =========================================
     画面サイズが切り替わったとき
  ========================================= */

  let previousMobileState = isMobile();


  window.addEventListener("resize", () => {

    const currentMobileState = isMobile();

    if (

      currentMobileState !==
      previousMobileState

    ) {

      floatingWindows.forEach(element => {

        element.style.left = "";

        element.style.top = "";

        element.style.right = "";

        element.style.bottom = "";

        element.style.zIndex = "";

      });

      previousMobileState =
        currentMobileState;

    }

    updateVisitedColors();

  });


  /* =========================================
     外部サイトから戻ってきたとき
  ========================================= */

  window.addEventListener(
    "pageshow",
    event => {

      if (event.persisted) {

        if (fadeLayer) {

          fadeLayer.hidden = true;

        }

        if (darkLoading) {

          darkLoading.hidden = true;

        }

        if (pixivModal) {

          pixivModal.hidden = true;

        }

        if (

          readStorage("room2-entered") === "yes"

        ) {

          enterHome();

        }

        modalBusy = false;

        selectedPixivLink = null;

      }

      updateVisitedColors();

      updateScrollLock();

    }
  );


  /* =========================================
     初期状態の整理
  ========================================= */

  if (pixivModal) {

    pixivModal.hidden = true;

  }

  if (darkLoading) {

    darkLoading.hidden = true;

  }

  if (fadeLayer) {

    fadeLayer.hidden = true;

  }


  /* =========================================
     読み込み画面を開始する
  ========================================= */

  if (startup) {

    if (navigationType === "reload") {

      showStartup();

    } else if (

      alreadyEntered &&

      (
        navigationType === "back_forward" ||
        returningInsideSite
      )

    ) {

      enterHome();

    } else {

      showStartup();

    }

  }

  updateScrollLock();

});
