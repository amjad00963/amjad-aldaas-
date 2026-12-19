
document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // 1. التنقل بين الشاشات
  // =====================================

  const screens = {
    gift: document.getElementById("screen-gift"),
    garden: document.getElementById("screen-garden"),
    meter: document.getElementById("screen-meter"),
    letter: document.getElementById("screen-letter"),
    finale: document.getElementById("screen-finale")
  };

  function goToScreen(name) {
    if (!screens[name]) return;

    Object.values(screens).forEach(screen => {
      screen.classList.remove("active");
    });

    screens[name].classList.add("active");
    window.scrollTo(0, 0);
  }


  // =====================================
  // 2. إعداد الصوت والتشغيل التلقائي
  // =====================================

  const audio = document.getElementById("bg-audio");
  const audioBtn = document.getElementById("audio-toggle-btn");
  const audioStatus = document.getElementById("audio-status");

  let audioStarted = false;

  function updateAudioUI() {
    if (!audioBtn || !audioStatus) return;

    if (audio.paused) {
      audioBtn.textContent = "▶ تشغيل الأنشودة";
      audioStatus.textContent = "متوقف مؤقتاً";
    } else {
      audioBtn.textContent = "⏸ إيقاف الأنشودة";
      audioStatus.textContent = "يعمل الآن...";
    }
  }

  async function startMusic() {
    if (audioStarted) return;

    audioStarted = true;

    try {
      audio.volume = 0.5;
      await audio.play();
      updateAudioUI();

    } catch (error) {
      audioStarted = false;

      if (audioStatus) {
        audioStatus.textContent =
          "تعذر التشغيل، اضغط زر تشغيل الأنشودة";
      }
    }
  }

  // زر التحكم بالصوت في المرحلة الأخيرة
  audioBtn.addEventListener("click", async () => {

    if (audio.paused) {
      try {
        await audio.play();
        audioStarted = true;
        updateAudioUI();

      } catch (error) {
        audioStatus.textContent = "تعذر تشغيل الصوت";
      }

    } else {
      audio.pause();
      updateAudioUI();
    }

  });

  audio.addEventListener("play", updateAudioUI);
  audio.addEventListener("pause", updateAudioUI);


  // =====================================
  // 3. فتح الهدية
  // =====================================

  const ribbon = document.getElementById("ribbon");

  let startY = 0;
  let isDragging = false;
  let giftOpened = false;
  let suppressNextClick = false;

  function openGift() {
    if (giftOpened) return;

    giftOpened = true;
    isDragging = false;

    // تشغيل الأنشودة عند فتح الهدية
    startMusic();

    ribbon.style.transform = "";
    ribbon.classList.remove("dragging");
    ribbon.classList.add("opened");

    setTimeout(() => {
      goToScreen("garden");
    }, 450);
  }

  ribbon.addEventListener("pointerdown", event => {
    if (giftOpened) return;

    startY = event.clientY;
    isDragging = true;

    ribbon.classList.add("dragging");

    try {
      ribbon.setPointerCapture(event.pointerId);
    } catch (error) {}
  });

  ribbon.addEventListener("pointermove", event => {
    if (!isDragging || giftOpened) return;

    const distance = Math.max(0, event.clientY - startY);

    ribbon.style.transform = `translateY(${distance}px)`;

    if (distance >= 110) {
      suppressNextClick = true;
      openGift();
    }
  });

  ribbon.addEventListener("pointerup", event => {
    if (!isDragging) return;

    const distance = Math.max(0, event.clientY - startY);

    isDragging = false;
    ribbon.classList.remove("dragging");

    if (distance < 10) {
      suppressNextClick = true;
      openGift();
    } else {
      suppressNextClick = true;
      ribbon.style.transform = "";
    }

    setTimeout(() => {
      suppressNextClick = false;
    }, 100);
  });

  ribbon.addEventListener("pointercancel", () => {
    isDragging = false;
    ribbon.classList.remove("dragging");
    ribbon.style.transform = "";
  });

  ribbon.addEventListener("click", () => {
    if (suppressNextClick) return;
    openGift();
  });


  // =====================================
  // 4. بستان الامتنان
  // =====================================

  const flowerCards = document.querySelectorAll(".flower-card");
  const openedCountEl = document.getElementById("opened-count");
  const msgBox = document.getElementById("flower-message-box");
  const toMeterBtn = document.getElementById("to-meter-btn");

  let openedCount = 0;

  flowerCards.forEach(card => {

    card.addEventListener("click", () => {

      msgBox.textContent = card.dataset.msg;
      msgBox.classList.remove("hidden");

      if (!card.classList.contains("opened")) {

        card.classList.add("opened");
        openedCount++;

        openedCountEl.textContent = openedCount;

        if (openedCount === flowerCards.length) {
          toMeterBtn.classList.remove("hidden");
        }
      }

    });

  });

  toMeterBtn.addEventListener("click", () => {
    goToScreen("meter");
  });


  // =====================================
  // 5. مقياس المحبة
  // =====================================

  const slider = document.getElementById("love-slider");
  const meterValue = document.getElementById("meter-value");
  const meterComment = document.getElementById("meter-comment");

  slider.addEventListener("input", () => {

    const value = Number(slider.value);

    meterValue.textContent = `${value}%`;

    if (value < 30) {

      meterComment.textContent =
        "لا، ظلمتني! المحبة أكبر من ذلك بكثير.";

    } else if (value < 70) {

      meterComment.textContent =
        "قريب... لكن ما زالت في القلب مساحة أكبر.";

    } else if (value < 100) {

      meterComment.textContent =
        "ممتاز، اقتربت جداً من الحقيقة!";

    } else {

      meterComment.textContent =
        "100% — وأكثر مما تتسع له الأرقام ❤️";

    }

  });

  document.getElementById("to-letter-btn").addEventListener("click", () => {
    goToScreen("letter");
  });


  // =====================================
  // 6. الرسالة الشخصية
  // =====================================

  const revealBtn = document.getElementById("reveal-letter-btn");
  const letterPaper = document.getElementById("letter-paper");
  const toFinaleBtn = document.getElementById("to-finale-btn");

  revealBtn.addEventListener("click", () => {

    revealBtn.classList.add("hidden");
    letterPaper.classList.remove("hidden");
    toFinaleBtn.classList.remove("hidden");

  });

  toFinaleBtn.addEventListener("click", () => {
    goToScreen("finale");
  });


  // =====================================
  // 7. الأدعية
  // =====================================

  const duas = [
    "اللهم ارزق امي طمأنينة القلب، وسعة الرزق، ودوام العافية.",
    "اللهم اجعل أيامها القادمة أجمل مما مضى، وحقق لها كل ما تتمنى.",
    "اللهم احفظها بحفظك، وبارك في عمرها وعملها وأهلها.",
    "اللهم أسعد قلبها سعادة لا تزول، ويسّر لها كل أمر عسير."
  ];

  let duaIndex = 0;

  const duaText = document.getElementById("dua-text");

  document.getElementById("next-dua-btn").addEventListener("click", () => {

    duaIndex = (duaIndex + 1) % duas.length;
    duaText.textContent = duas[duaIndex];

  });


  // =====================================
  // 8. انتهاء الصوت
  // =====================================

  audio.addEventListener("ended", () => {
    updateAudioUI();
    audioStatus.textContent = "انتهى التشغيل";
  });


  // =====================================
  // 9. إعادة تشغيل المشروع بالكامل
  // =====================================

  document.getElementById("restart-btn").addEventListener("click", () => {

    // إعادة الهدية
    giftOpened = false;
    isDragging = false;
    startY = 0;
    suppressNextClick = false;

    ribbon.classList.remove("opened", "dragging");
    ribbon.style.transform = "";

    // إعادة الزهور
    openedCount = 0;
    openedCountEl.textContent = "0";

    flowerCards.forEach(card => {
      card.classList.remove("opened");
    });

    msgBox.textContent = "";
    msgBox.classList.add("hidden");

    toMeterBtn.classList.add("hidden");

    // إعادة مقياس المحبة
    slider.value = 50;
    meterValue.textContent = "50%";

    meterComment.textContent =
      "نصف الطريق... لكن الحقيقة أكبر بكثير!";

    // إعادة الرسالة
    revealBtn.classList.remove("hidden");
    letterPaper.classList.add("hidden");
    toFinaleBtn.classList.add("hidden");

    // إعادة الأدعية
    duaIndex = 0;
    duaText.textContent = duas[0];

    // إيقاف الصوت وإعادته للبداية
    audio.pause();
    audio.currentTime = 0;
    audioStarted = false;

    audioBtn.textContent = "▶ تشغيل الأنشودة";
    audioStatus.textContent = "اضغط للاستماع";

    // العودة للبداية
    goToScreen("gift");

  });

});
