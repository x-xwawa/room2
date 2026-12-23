
/* =========================================
   フォント
========================================= */

@font-face {
  font-family: "Koromame";
  src: url("fonts/Koromame-Regular.woff2") format("woff2");
  font-weight: normal;
  font-style: normal;
  font-display: swap;
}


/* =========================================
   基本設定・色の設定

   サイト全体の色を変更したい場合は
   主にここを変更します。
========================================= */

:root {
  --text-color: #6324ff;
  --hover-color: #ff00aa;

  --background-color: #ded5fa;
  --sidebar-color: #65f5f5;
  --table-border: #00e5e5;

  --window-border: #9465ff;
  --window-titlebar: #e9e4fa;
  --window-inner-border: #cdbcf5;

  --mail-background: #fff16a;

  --sidebar-width: 29%;

  --font-main: "Koromame", monospace;
}


/* =========================================
   全体の初期設定
========================================= */

* {
  box-sizing: border-box;
}

html {
  margin: 0;
  padding: 0;
  min-height: 100%;
}

body {
  margin: 0;
  padding: 0;

  min-height: 100vh;

  font-family: var(--font-main);
  font-size: 16px;
  font-weight: normal;

  color: var(--text-color);
  background: var(--background-color);

  overflow-x: hidden;

  -webkit-text-size-adjust: 100%;
  text-size-adjust: 100%;
}

button,
input,
textarea {
  font-family: inherit;
  font-size: inherit;
  color: inherit;
}

button {
  cursor: pointer;
}

img {
  max-width: 100%;
  vertical-align: middle;
}

p,
figure {
  margin: 0;
}

[hidden] {
  display: none !important;
}


/* =========================================
   リンクの色
========================================= */

a,
a:visited {
  color: var(--text-color);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.site-link {
  cursor: pointer;
}

/* PCでマウスをかざしたとき */

@media (hover: hover) and (pointer: fine) {
  a:hover {
    color: var(--hover-color);
  }
}

/* タップした瞬間 */

a:active {
  color: var(--hover-color);
}

/* 一度押したリンク
   JavaScriptからこのクラスを付けます */

a.is-visited {
  color: var(--hover-color);
}

a:focus-visible,
button:focus-visible {
  outline: 2px dotted var(--hover-color);
  outline-offset: 3px;
}


/* =========================================
   GIF絵文字
========================================= */

.emoji {
  display: inline-block;

  width: 1em;
  height: 1em;

  object-fit: contain;

  vertical-align: -0.12em;

  flex-shrink: 0;
}


/* =========================================
   🍙・💅のふわふわアニメーション
========================================= */

.floating-emoji {
  display: inline-block;

  font-family: "Segoe UI Emoji",
               "Apple Color Emoji",
               sans-serif;

  font-size: 1em;
  line-height: 1;

  text-decoration: none;

  animation: emoji-float 2.2s ease-in-out infinite;
}

@keyframes emoji-float {
  0%, 100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-4px);
  }
}


/* =========================================
   PC版：左側の水色のサイドバー
========================================= */

.pc-sidebar {
  position: fixed;

  top: 0;
  left: 0;
  bottom: 0;

  width: var(--sidebar-width);

  background: var(--sidebar-color);

  border-right: 7px ridge #d5d5d5;

  overflow-y: auto;

  z-index: 20;
}

.pc-menu {
  min-height: 100%;

  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  align-items: center;

  padding: 40px 12px 50px;

  font-size: clamp(15px, 1.2vw, 21px);
  line-height: 1.8;
}

.menu-group {
  display: flex;
  flex-direction: column;
  align-items: center;

  gap: 12px;
}

.pc-menu .site-link,
.pc-menu .preparing-link {
  display: flex;
  align-items: center;
  justify-content: center;

  gap: 7px;

  white-space: nowrap;
}

.pc-menu .emoji {
  width: 1em;
  height: 1em;
}

.menu-separator {
  margin: 2px 0;
}

.preparing-link {
  text-decoration: underline;
  cursor: default;
}


/* =========================================
   PC版：右側のメインページ
========================================= */

.main-page {
  position: relative;

  margin-left: var(--sidebar-width);

  width: calc(100% - var(--sidebar-width));

  min-height: 100vh;

  overflow: hidden;
  overflow: clip;
}


/* =========================================
   水玉の背景
========================================= */

.dots-area {
  position: relative;

  min-height: 73vh;

  padding-bottom: 70px;

  background-color: var(--background-color);

  background-image:
    url("images/background/dots_pc.png");

  background-position: center top;
  background-size: 100% auto;
  background-repeat: repeat-y;
}

.main-content {
  position: relative;

  width: 100%;

  margin: 0 auto;
}


/* =========================================
   虹色の流れる文字
========================================= */

.marquee {
  position: relative;

  width: 100%;

  overflow: hidden;

  background: #ffffff;

  white-space: nowrap;
}

.marquee-track {
  display: flex;
  align-items: center;

  width: max-content;

  animation: marquee-right 22s linear infinite;
}

.rainbow-text {
  display: inline-block;

  flex-shrink: 0;

  padding-right: 28px;

  color: #ff0099;

  background-image: linear-gradient(
    90deg,
    #ff0099 0%,
    #c24dbd 14%,
    #655cff 27%,
    #00cfe8 40%,
    #00dd54 54%,
    #b8dc00 67%,
    #ffc000 79%,
    #ff735b 90%,
    #ff0099 100%
  );

  -webkit-background-clip: text;
  background-clip: text;

  -webkit-text-fill-color: transparent;
}

@keyframes marquee-right {
  from {
    transform: translateX(-50%);
  }

  to {
    transform: translateX(0);
  }
}

.visitor-marquee {
  font-size: clamp(16px, 1.65vw, 30px);

  line-height: 1.25;

  padding: 8px 0;
}

.copyright-marquee {
  font-size: clamp(17px, 1.9vw, 32px);

  line-height: 1.3;

  padding: 7px 0;
}

.copyright-marquee .marquee-track {
  animation-duration: 28s;
}


/* =========================================
   はじめまして・あいさつ
========================================= */

.greeting {
  width: fit-content;

  margin: 44px auto 0;

  font-size: clamp(15px, 1.1vw, 20px);
  line-height: 1.5;

  text-align: left;
}

.greeting .emoji {
  margin-left: 3px;
}


/* =========================================
   スマホ版のリンク表

   PCでは表示しません。
========================================= */

.sp-menu {
  display: none;
}


/* =========================================
   お題箱・おにぎりのエリア
========================================= */

.message-section {
  position: relative;

  width: 100%;

  margin-top: 52px;

  text-align: center;
}

.odaibako-button {
  display: block;

  width: 22%;

  margin: 0 auto;

  animation: odaibako-glow 2.6s ease-in-out infinite;
}

.odaibako-button img {
  display: block;

  width: 100%;
  height: auto;
}


/* お題箱をゆっくり発光させる */

@keyframes odaibako-glow {
  0%, 100% {
    filter: brightness(1);
    box-shadow: 0 0 0 transparent;
  }

  50% {
    filter: brightness(1.12);
    box-shadow: 0 0 12px 3px #e0ff8f;
  }
}


/* お題箱の下の文章 */

.message-text {
  width: fit-content;

  margin: 15px auto 0;

  font-size: clamp(15px, 1.1vw, 20px);

  line-height: 1.55;

  text-align: left;
}

.message-text .emoji {
  margin-left: 2px;
}


/* =========================================
   おにぎり画像・キャプション
========================================= */

.onigiri-object {
  position: absolute;

  top: -4px;
  left: 60%;

  width: 10%;

  margin: 0;

  z-index: 2;

  text-align: center;

  pointer-events: none;
}

.onigiri-object img {
  display: block;

  width: 100%;
  height: auto;

  filter: drop-shadow(
    3px 5px 6px rgba(110, 75, 220, 0.25)
  );
}

.onigiri-object figcaption {
  margin-top: 4px;

  font-size: clamp(8px, 0.65vw, 12px);

  color: #888888;

  white-space: nowrap;

  text-shadow: 1px 1px 3px #bcb1dc;
}


/* =========================================
   後から追加する装飾画像
========================================= */

.extra-object {
  position: absolute;

  width: 12%;

  text-align: center;

  z-index: 2;
}

.extra-object img {
  display: block;

  width: 100%;

  filter: drop-shadow(
    3px 5px 6px rgba(110, 75, 220, 0.25)
  );
}

.extra-object figcaption {
  font-size: 11px;
  color: #888888;
  text-shadow: 1px 1px 3px #bcb1dc;
}

.extra-object-left {
  top: 40%;
  left: 12%;
}

.extra-object-right {
  bottom: 0;
  right: 10%;
}


/* =========================================
   レトロウィンドウ共通設定
========================================= */

.retro-window {
  position: relative;

  padding: 5px;

  background: #ffffff;

  border: 1px solid var(--window-border);

  border-radius: 0;

  color: var(--text-color);
}

.window-titlebar {
  display: flex;

  align-items: center;
  justify-content: space-between;

  gap: 5px;

  min-height: 27px;

  padding: 2px 4px 2px 7px;

  background: var(--window-titlebar);

  border: 1px solid var(--window-inner-border);
}

.window-title {
  display: flex;
  align-items: center;

  gap: 5px;

  font-size: 0.95em;
}

.window-square,
.window-close {
  display: block;

  width: 26px;
  height: 21px;

  flex-shrink: 0;

  padding: 0;

  border: 1px solid #d6c9f4;

  border-radius: 0;

  background: #ffffff;
}

.window-close:active {
  background: #dcd0f7;
}

@media (hover: hover) {
  .window-close:hover {
    background: #f5e7ff;
  }
}


/* =========================================
   推しについての大きいウィンドウ
========================================= */

.profile-window {
  width: 38%;

  min-width: 340px;

  margin: 32px auto 0;

  font-size: clamp(13px, 1vw, 18px);
}

.profile-body {
  display: flex;
  flex-direction: column;

  min-height: 158px;

  padding: 10px 8px 0;
}

.profile-text {
  line-height: 1.45;
}


/* 後からイラストを入れる場所 */

.profile-illust {
  display: flex;

  justify-content: center;
  align-items: center;

  flex: 1;

  min-height: 80px;

  padding: 8px 0;
}

.profile-illust img {
  max-width: 100%;
  max-height: 240px;

  object-fit: contain;
}


/* ウィンドウ下部のリンク */

.profile-links {
  display: flex;
  align-items: center;

  flex-wrap: wrap;

  gap: 12px;

  min-height: 45px;

  margin: 0 3px;

  padding: 10px 5px;

  border-top: 1px solid #cdbcf5;

  font-size: 1.1em;
}

.profile-links .emoji {
  margin-right: -8px;
}


/* =========================================
   ドラッグで移動するウィンドウ
========================================= */

.floating-window {
  position: absolute;

  width: 21%;
  min-width: 160px;

  height: 175px;

  font-size: clamp(13px, 1vw, 18px);

  z-index: 5;

  box-shadow: 2px 3px 9px
    rgba(102, 71, 192, 0.18);
}

.floating-window .window-titlebar {
  min-height: 24px;
}

.floating-window .window-close {
  width: 24px;
  height: 18px;
}

.floating-window-body {
  padding: 12px 7px;

  line-height: 1.5;
}

.drag-handle {
  cursor: grab;

  touch-action: none;

  user-select: none;
  -webkit-user-select: none;
}

.floating-window.is-dragging .drag-handle {
  cursor: grabbing;
}

.floating-window.is-dragging {
  user-select: none;
  -webkit-user-select: none;
}


/* PC版：Error! の初期位置 */

.error-window {
  left: 10%;
  bottom: 24px;
  z-index: 6;
}

/* PC版：Trivia の初期位置 */

.trivia-window {
  top: 40%;
  right: 6.5%;
}


/* =========================================
   メールを送る
========================================= */

.mail-link {
  display: flex;

  justify-content: space-between;
  align-items: center;

  gap: 10px;

  width: 100%;

  padding: 2px 5px;

  background: var(--mail-background);

  font-size: clamp(14px, 1.1vw, 20px);

  line-height: 1.2;
}

.pc-mail-slot {
  width: 21%;

  margin: 26px auto 0;
}

.sp-mail-slot {
  display: none;
}


/* =========================================
   PC版：おみくじ・雲の背景
========================================= */

.omikuji-area {
  position: relative;

  padding: 50px 0 22px;

  background-color: #dfeffc;

  background-image:
    url("images/background/cloud_pc.jpeg");

  background-size: 100% auto;
  background-position: center top;
  background-repeat: repeat-y;

  text-align: center;
}

.omikuji-button {
  display: block;

  width: 17.5%;

  margin: 0 auto;
}

.omikuji-button img {
  display: block;

  width: 100%;
  height: auto;
}

.omikuji-button:active {
  transform: translateY(2px);
}

.omikuji-status {
  margin-top: 5px;

  font-size: 14px;
}


/* =========================================
   フッター・素材クレジット
========================================= */

.site-footer {
  background-color: #dfeffc;

  background-image:
    url("images/background/cloud_pc.jpeg");

  background-position: center bottom;
  background-size: 100% auto;
}

.credits {
  padding: 12px 8px 16px;

  color: #999999;

  font-size: 11px;

  text-align: center;
}

.credits a,
.credits a:visited {
  color: #999999;
}

.credits a:hover {
  color: var(--hover-color);
}


/* =========================================
   モーダル共通
   読み込み・pixiv確認ウィンドウ
========================================= */

.modal-backdrop {
  position: fixed;

  inset: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 16px;

  background: rgba(30, 20, 65, 0.27);

  z-index: 1000;
}

.dialog-window {
  width: min(460px, 90vw);

  padding: 5px;

  font-size: 18px;

  border: 1px solid var(--window-border);

  box-shadow: 0 10px 24px
    rgba(40, 20, 80, 0.16);
}

.dialog-window .window-titlebar {
  min-height: 28px;
}

.dialog-window .window-close {
  width: 27px;
  height: 22px;
}


/* =========================================
   最初の読み込みウィンドウ
========================================= */

.startup-backdrop {
  background-color: #aaa1ce;

  background-image:
    linear-gradient(
      rgba(30, 20, 65, 0.25),
      rgba(30, 20, 65, 0.25)
    ),
    url("images/background/dots_pc.png");

  background-position: center top;
  background-size: 100% auto;
  background-repeat: repeat-y;
}

.startup-icon {
  width: 23px;
  height: 23px;

  object-fit: contain;
}

.startup-body {
  padding: 26px 18px 14px;
}

.startup-body p {
  margin-bottom: 22px;
}


/* 青いプログレスバー */

.progress-track {
  width: 100%;
  height: 23px;

  background: #f7f5fc;

  border: 1px solid #c2b8d8;

  box-shadow: inset 1px 1px 2px
    rgba(70, 50, 110, 0.08);
}

.progress-fill {
  width: 0%;
  height: 100%;

  background: #b4e2f9;
}

.startup-actions {
  display: flex;

  justify-content: flex-end;

  margin-top: 38px;
}


/* =========================================
   レトロなボタン共通
========================================= */

.retro-button {
  min-width: 120px;

  padding: 7px 16px;

  color: var(--text-color);

  background: linear-gradient(
    to bottom,
    #ffffff,
    #f0ebfc
  );

  border: 1px solid #d2c4f3;

  border-radius: 0;
}

.retro-button:active {
  background: #ded2f8;
}

.primary-button {
  background: linear-gradient(
    to bottom,
    #f0eaff,
    #d6c6fa
  );
}

@media (hover: hover) {
  .retro-button:hover {
    color: var(--hover-color);
  }
}


/* =========================================
   pixiv確認ウィンドウ
========================================= */

.pixiv-modal-body {
  display: flex;
  flex-direction: column;

  min-height: 190px;

  padding: 22px 12px 14px;
}

.pixiv-modal-body p {
  line-height: 1.6;
}

.modal-actions {
  display: flex;

  gap: 10px;

  margin-top: auto;

  padding-top: 30px;
}

.modal-actions .retro-button {
  flex: 1;

  min-width: 0;
}


/* =========================================
   キャンセル時の暗転・ぐるぐる
========================================= */

.dark-loading {
  position: fixed;

  inset: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  background: #000000;

  z-index: 2000;
}

.spinner {
  width: 36px;
  height: 36px;

  border: 3px solid rgba(255, 255, 255, 0.2);
  border-top-color: #ffffff;

  border-radius: 50%;

  animation: spinner-rotate 0.75s linear infinite;
}

@keyframes spinner-rotate {
  to {
    transform: rotate(360deg);
  }
}


/* =========================================
   pixivを開くときの白いフェード
========================================= */

.fade-layer {
  position: fixed;

  inset: 0;

  background: #ffffff;

  z-index: 1900;

  animation: white-fade 0.35s ease forwards;
}

@keyframes white-fade {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}


/* =========================================
   ネイル・おみくじの個別ページ用

   後から内容を追加する予定です。
========================================= */

.subpage {
  min-height: 100vh;

  padding: 40px 20px;

  background-color: var(--background-color);

  background-image:
    url("images/background/dots_pc.png");

  background-position: center top;
  background-size: 100% auto;
  background-repeat: repeat-y;

  text-align: center;
}

.subpage-window {
  width: min(600px, 100%);

  margin: 30px auto;

  text-align: left;
}

.subpage-body {
  padding: 30px 20px;
}


/* =========================================

   ここからスマホ版・小さい画面専用

   PC版とは大きく異なるレイアウトにします。

========================================= */

@media screen and (max-width: 767px) {

  body {
    font-size: 3.2vw;
  }


  /* PC版サイドバーを非表示 */

  .pc-sidebar {
    display: none;
  }

  .main-page {
    width: 100%;

    margin-left: 0;
  }


  /* スマホ専用の水玉背景 */

  .dots-area {
    min-height: 0;

    padding-top: 5.3vw;
    padding-bottom: 0;

    background-image:
      url("images/background/dots_sp.png");

    background-size: 100% auto;
    background-position: center top;
  }


  /* 上下の流れる文字 */

  .visitor-marquee {
    padding: 1.1vw 0;

    font-size: 3.5vw;

    line-height: 1.25;
  }

  .copyright-marquee {
    padding: 1.5vw 0;

    font-size: 3.7vw;

    line-height: 1.3;
  }

  .marquee-track {
    animation-duration: 18s;
  }

  .copyright-marquee .marquee-track {
    animation-duration: 24s;
  }

  .rainbow-text {
    padding-right: 4vw;
  }


  /* あいさつ */

  .greeting {
    margin-top: 5vw;

    font-size: 3.4vw;

    line-height: 1.4;
  }


  /* =======================================
     スマホ版：水色の2列リンク表
  ======================================= */

  .sp-menu {
    display: grid;

    grid-template-columns: 59% 41%;

    width: 70%;

    margin: 5.5vw auto 0;

    padding: 1px;

    border: 1.5px solid var(--table-border);

    gap: 0;

    font-size: 3.65vw;

    line-height: 1.3;
  }

  .sp-menu .site-link,
  .sp-menu .preparing-link {
    display: flex;

    align-items: center;

    gap: 1vw;

    min-width: 0;
    min-height: 6.5vw;

    margin: 1px;

    padding: 0.7vw 1vw;

    border: 1px solid var(--table-border);

    white-space: nowrap;
  }

  .sp-menu .emoji {
    width: 3.5vw;
    height: 3.5vw;
  }

  .sp-menu .site-link span,
  .sp-menu .preparing-link span {
    letter-spacing: -0.04em;
  }


  /* =======================================
     お題箱
  ======================================= */

  .message-section {
    margin-top: 8.5vw;
  }

  .odaibako-button {
    width: 47%;
  }

  .message-text {
    margin-top: 3vw;

    font-size: 3.25vw;

    line-height: 1.45;
  }


  /* スマホ版のおにぎりの位置 */

  .onigiri-object {
    top: -13.5vw;

    left: auto;
    right: 2%;

    width: 20%;

    z-index: 3;
  }

  .onigiri-object figcaption {
    margin-top: 1vw;

    font-size: 1.9vw;
  }

  .onigiri-object img {
    filter: drop-shadow(
      3px 4px 6px rgba(110, 75, 220, 0.25)
    );
  }


  /* 後から追加する画像 */

  .extra-object {
    width: 20%;
  }

  .extra-object-left {
    top: 45%;
    left: 0;
  }

  .extra-object-right {
    bottom: -8vw;
    right: 0;
  }


  /* =======================================
     スマホ版：ウィンドウ共通
  ======================================= */

  .retro-window {
    padding: 1.3vw;

    border-width: 1px;
  }

  .window-titlebar {
    min-height: 5.6vw;

    padding: 0.5vw 0.6vw 0.5vw 1vw;

    gap: 1vw;
  }

  .window-square,
  .window-close {
    width: 5.8vw;
    height: 4.5vw;
  }


  /* 推しのウィンドウ */

  .profile-window {
    width: 81%;

    min-width: 0;

    margin: 4.7vw auto 0;

    font-size: 2.85vw;
  }

  .profile-body {
    min-height: 30vw;

    padding: 2.3vw 1.4vw 0;
  }

  .profile-text {
    line-height: 1.45;
  }

  .profile-illust {
    min-height: 19vw;

    padding: 1.5vw 0;
  }

  .profile-links {
    min-height: 10vw;

    margin: 0;

    padding: 2.5vw 1vw;

    gap: 3vw;

    font-size: 3.5vw;
  }

  .profile-links .emoji {
    margin-right: -2vw;
  }


  /* =======================================
     スマホ版：見切れたウィンドウ
  ======================================= */

  .floating-window {
    width: 44%;

    min-width: 0;

    height: 32vw;

    font-size: 3vw;
  }

  .floating-window .window-titlebar {
    min-height: 5.2vw;
  }

  .floating-window .window-close {
    width: 5.2vw;
    height: 4.2vw;
  }

  .floating-window-body {
    padding: 2.6vw 1vw;

    line-height: 1.5;
  }


  /* 右側から見切れる Error! */

  .error-window {
    top: auto;
    bottom: -17vw;

    left: 80%;
    right: auto;
  }


  /* 左側から見切れる Trivia */

  .trivia-window {
    top: auto;
    bottom: -34vw;

    left: -23%;
    right: auto;
  }


  /* =======================================
     スマホ版：おみくじ
     雲ではなく水玉背景を使用
  ======================================= */

  .omikuji-area {
    padding: 7vw 0 5.5vw;

    background-color: var(--background-color);

    background-image:
      url("images/background/dots_sp.png");

    background-size: 100% auto;
  }

  .omikuji-button {
    width: 42%;
  }

  .omikuji-status {
    margin-top: 1vw;

    font-size: 3.1vw;
  }


  /* スマホ版のメールの位置 */

  .pc-mail-slot {
    display: none;
  }

  .sp-mail-slot {
    display: block;

    width: 50%;

    margin: 3vw auto 0;
  }

  .mail-link {
    padding: 0.3vw 1vw;

    font-size: 3.5vw;
  }


  /* =======================================
     スマホ版：フッター
  ======================================= */

  .site-footer {
    background-color: var(--background-color);

    background-image:
      url("images/background/dots_sp.png");

    background-size: 100% auto;
  }

  .credits {
    padding: 3vw 2vw 4vw;

    font-size: 2.5vw;
  }


  /* =======================================
     スマホ版：モーダル
  ======================================= */

  .modal-backdrop {
    padding: 0;
  }

  .dialog-window {
    width: 70%;

    padding: 1.2vw;

    font-size: 3.1vw;
  }

  .dialog-window .window-titlebar {
    min-height: 4.9vw;
  }

  .dialog-window .window-close {
    width: 5vw;
    height: 4vw;
  }


  /* 最初の読み込みウィンドウ */

  .startup-backdrop {
    background-image:
      linear-gradient(
        rgba(30, 20, 65, 0.25),
        rgba(30, 20, 65, 0.25)
      ),
      url("images/background/dots_sp.png");

    background-size: 100% auto;
  }

  .startup-icon {
    width: 4.3vw;
    height: 4.3vw;
  }

  .startup-body {
    padding: 5.5vw 4vw 2.5vw;
  }

  .startup-body p {
    margin-bottom: 4vw;
  }

  .progress-track {
    height: 3.8vw;
  }

  .startup-actions {
    margin-top: 8.5vw;
  }


  /* ボタン */

  .retro-button {
    min-width: 25vw;

    padding: 1.1vw 2vw;

    font-size: 3.1vw;
  }


  /* pixiv確認ウィンドウ */

  .pixiv-modal-body {
    min-height: 34vw;

    padding: 4.3vw 2.8vw 2.5vw;
  }

  .modal-actions {
    gap: 2vw;

    padding-top: 5vw;
  }

  .modal-actions .retro-button {
    min-width: 0;

    padding: 1.7vw 1vw;
  }


  /* 暗転時のぐるぐる */

  .spinner {
    width: 30px;
    height: 30px;
  }


  /* 個別ページ */

  .subpage {
    background-image:
      url("images/background/dots_sp.png");
  }

}


/* =========================================
   動きを減らす設定を利用している人への配慮
========================================= */

@media (prefers-reduced-motion: reduce) {

  .marquee-track,
  .floating-emoji,
  .odaibako-button {
    animation: none;
  }

  .fade-layer {
    animation-duration: 0.01s;
  }

}

/* =========================================
   お題箱・おみくじの文字を画像に重ねる
========================================= */

.odaibako-button,
.omikuji-button {
  position: relative;
  text-decoration: none;
}

.odaibako-button::after,
.omikuji-button::after {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-main);
  font-weight: normal;
  line-height: 1;
  white-space: nowrap;
  pointer-events: none;
}

.odaibako-button::after {
  content: "お題箱";
  font-size: clamp(18px, 2.2vw, 38px);
  color: #00bfc9;
  text-shadow: 1px 1px 2px #ffffff;
}

.omikuji-button::after {
  content: "おみくじ";
  font-size: clamp(18px, 2vw, 36px);
  color: var(--text-color);
  text-shadow: 1px 1px 2px #e9e4fa;
}

@media screen and (max-width: 767px) {
  .odaibako-button::after {
    font-size: 6vw;
  }

  .omikuji-button::after {
    font-size: 5.5vw;
  }
}

