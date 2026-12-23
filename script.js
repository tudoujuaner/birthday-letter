(() => {
  "use strict";

  /* ---------- 文字内容 ---------- */

  const content = document.querySelector("#letter-content");
  const fallbackText = "（这里会放入写给你的信。）";

  function renderLetter() {
    const source = typeof window.LETTER_TEXT === "string" ? window.LETTER_TEXT : "";
    const paragraphs = source
      .replace(/\r\n?/g, "\n")
      .split(/\n[^\S\r\n]*\n+/)
      .map((block) => block.replace(/^\n+|\n+$/g, ""))
      .filter((block) => block.trim().length > 0);

    content.replaceChildren();

    if (paragraphs.length === 0) {
      const paragraph = document.createElement("p");
      paragraph.textContent = fallbackText;
      content.appendChild(paragraph);
      return;
    }

    for (const text of paragraphs) {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      content.appendChild(paragraph);
    }
  }

  renderLetter();

  /* ---------- 背景音乐：周深《小美满》 ---------- */

  const VIDEO_ID = "9vT5ni5WDCY";
  const toggleButton = document.querySelector("#music-toggle");
  const label = document.querySelector("#music-label");
  const fallbackLink = document.querySelector("#music-fallback");

  const labels = {
    loading: "准备音乐…",
    idle: "播放音乐",
    playing: "暂停音乐",
    error: "音乐暂不可用",
  };

  const ariaLabels = {
    loading: "背景音乐加载中：周深《小美满》",
    idle: "播放背景音乐：周深《小美满》",
    playing: "暂停背景音乐：周深《小美满》",
    error: "背景音乐暂不可用",
  };

  let state = "loading";
  let player = null;
  let playerReady = false;
  let wantsPlay = false;
  let watchdog = null;

  function setState(nextState) {
    state = nextState;
    toggleButton.dataset.state = nextState;
    toggleButton.disabled = nextState === "loading" || nextState === "error";
    toggleButton.setAttribute("aria-busy", String(nextState === "loading"));
    toggleButton.setAttribute("aria-pressed", String(nextState === "playing"));
    toggleButton.setAttribute("aria-label", ariaLabels[nextState]);
    label.textContent = labels[nextState];
    fallbackLink.hidden = nextState !== "error";
  }

  function createPlayer() {
    if (player || !window.YT || typeof window.YT.Player !== "function") {
      return;
    }

    const playerVars = {
      autoplay: 0,
      controls: 0,
      disablekb: 1,
      fs: 0,
      iv_load_policy: 3,
      loop: 1,
      modestbranding: 1,
      playlist: VIDEO_ID,
      playsinline: 1,
      rel: 0,
    };

    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      playerVars.origin = window.location.origin;
    }

    try {
      player = new window.YT.Player("youtube-player", {
        width: "320",
        height: "180",
        videoId: VIDEO_ID,
        playerVars,
        events: {
          onReady: () => {
            playerReady = true;
            window.clearTimeout(watchdog);
            wantsPlay = false;
            setState("idle");
          },
          onStateChange: (event) => {
            if (!window.YT || !window.YT.PlayerState || state === "error") {
              return;
            }

            switch (event.data) {
              case window.YT.PlayerState.PLAYING:
                // 用户刚在缓冲期间点了暂停时，不让延迟到达的播放事件覆盖暂停状态。
                if (!wantsPlay) {
                  try {
                    player.pauseVideo();
                  } catch (error) {
                    // 忽略暂停失败，等待下一次用户操作。
                  }
                  break;
                }
                setState("playing");
                break;

              case window.YT.PlayerState.BUFFERING:
                if (wantsPlay) {
                  setState("playing");
                }
                break;

              case window.YT.PlayerState.PAUSED:
                wantsPlay = false;
                setState("idle");
                break;

              case window.YT.PlayerState.ENDED:
                // 再补一次循环，避免个别浏览器忽略 playlist 循环参数。
                wantsPlay = true;
                try {
                  player.seekTo(0, true);
                  player.playVideo();
                } catch (error) {
                  setState("idle");
                }
                break;

              default:
                break;
            }
          },
          onError: () => {
            window.clearTimeout(watchdog);
            playerReady = false;
            wantsPlay = false;
            setState("error");
          },
        },
      });
    } catch (error) {
      window.clearTimeout(watchdog);
      setState("error");
    }
  }

  window.onYouTubeIframeAPIReady = () => {
    createPlayer();
  };

  function loadYouTubeApi() {
    // 给慢网络留足时间；如果最终加载失败，会显示备用入口。
    watchdog = window.setTimeout(() => {
      if (!playerReady) {
        setState("error");
      }
    }, 10000);

    const apiScript = document.createElement("script");
    apiScript.src = "https://www.youtube.com/iframe_api";
    apiScript.async = true;
    apiScript.addEventListener("error", () => {
      if (!playerReady) {
        window.clearTimeout(watchdog);
        setState("error");
      }
    });
    document.head.appendChild(apiScript);
  }

  toggleButton.addEventListener("click", () => {
    if (!playerReady || !player) {
      return;
    }

    if (state === "playing") {
      wantsPlay = false;
      player.pauseVideo();
      return;
    }

    // 只有用户主动点击时才调用 playVideo，绝不自动播放。
    wantsPlay = true;
    player.playVideo();
  });

  loadYouTubeApi();
})();
