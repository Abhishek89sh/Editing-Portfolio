
/* =========================================
   MY EDITS
   SHORT + LONG FORM
   YOUTUBE EMBEDS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       ELEMENTS
    ========================================= */

    const shortContainer =
        document.getElementById("shortEdits");

    const longContainer =
        document.getElementById("longEdits");

    const shortCount =
        document.getElementById("shortCount");

    const longCount =
        document.getElementById("longCount");


    /* =========================================
       LOAD JSON FILES
    ========================================= */

    async function loadPortfolioVideos() {

        try {

            const [
                shortResponse,
                longResponse
            ] = await Promise.all([
                fetch("data/short-form.json"),
                fetch("data/long-form.json")
            ]);

            if (!shortResponse.ok) {
                throw new Error("short-form.json could not be loaded.");
            }

            if (!longResponse.ok) {
                throw new Error("long-form.json could not be loaded.");
            }

            const shortData =
                await shortResponse.json();

            const longData =
                await longResponse.json();

            const shortVideos =
                Array.isArray(shortData.videos)
                    ? shortData.videos
                    : [];

            const longVideos =
                Array.isArray(longData.videos)
                    ? longData.videos
                    : [];


            /* =====================================
               COUNTS
            ===================================== */

            shortCount.textContent =
                `${String(shortVideos.length).padStart(2, "0")} PROJECTS`;

            longCount.textContent =
                `${String(longVideos.length).padStart(2, "0")} PROJECTS`;


            /* =====================================
               RENDER
            ===================================== */

            renderShortVideos(shortVideos);

            renderLongVideos(longVideos);


        } catch (error) {

            console.error(
                "Portfolio video loading error:",
                error
            );

            shortContainer.innerHTML = `
                <div class="no-edits">
                    Unable to load short-form edits.
                </div>
            `;

            longContainer.innerHTML = `
                <div class="no-edits">
                    Unable to load long-form edits.
                </div>
            `;

        }

    }


    /* =========================================
       GET YOUTUBE VIDEO ID
    ========================================= */

    function getYouTubeID(url) {

        if (!url || typeof url !== "string") {
            return "";
        }

        try {

            const parsedUrl = new URL(url);

            // Shorts
            if (parsedUrl.pathname.includes("/shorts/")) {

                return parsedUrl.pathname
                    .split("/shorts/")[1]
                    .split("/")[0];

            }

            // Standard YouTube video
            if (parsedUrl.searchParams.has("v")) {

                return parsedUrl.searchParams.get("v");

            }

            // youtu.be links
            if (parsedUrl.hostname.includes("youtu.be")) {

                return parsedUrl.pathname.slice(1);

            }

            // Embedded links
            if (parsedUrl.pathname.includes("/embed/")) {

                return parsedUrl.pathname
                    .split("/embed/")[1]
                    .split("/")[0];

            }

            return "";

        } catch (error) {

            return "";

        }

    }


    /* =========================================
       CREATE YOUTUBE EMBED URL
    ========================================= */

    function getYouTubeEmbedURL(videoID, autoplay = false) {

        return `https://www.youtube-nocookie.com/embed/${videoID}?autoplay=${autoplay ? 1 : 0}&controls=1&rel=0&playsinline=1`;

    }


    /* =========================================
       RENDER SHORT VIDEOS
    ========================================= */

    function renderShortVideos(videos) {

        shortContainer.innerHTML = "";

        if (!videos.length) {

            shortContainer.innerHTML = `
                <div class="no-edits">
                    No short-form edits available.
                </div>
            `;

            return;

        }

        videos.forEach((video, index) => {

            const card = createShortCard(video, index);

            if (card) {
                shortContainer.appendChild(card);
            }

        });

    }


    /* =========================================
       RENDER LONG VIDEOS
    ========================================= */

    function renderLongVideos(videos) {

        longContainer.innerHTML = "";

        if (!videos.length) {

            longContainer.innerHTML = `
                <div class="no-edits">
                    No long-form edits available.
                </div>
            `;

            return;

        }

        videos.forEach((video, index) => {

            const card = createLongCard(video, index);

            if (card) {
                longContainer.appendChild(card);
            }

        });

    }


    /* =========================================
       CREATE SHORT CARD
    ========================================= */

    function createShortCard(video, index) {

        const videoID = getYouTubeID(video.youtube);

        if (!videoID) {

            console.warn(
                "Invalid YouTube URL:",
                video.title
            );

            return null;

        }

        const article =
            document.createElement("article");

        article.className =
            "short-edit-card";


        article.innerHTML = `

            <div class="short-edit-media youtube-media">

                <iframe
                    src="${getYouTubeEmbedURL(videoID)}"
                    title="${escapeHTML(video.title)}"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowfullscreen
                    referrerpolicy="strict-origin-when-cross-origin"
                ></iframe>

                <div class="short-edit-overlay"></div>

                <span class="edit-video-number">
                    ${String(index + 1).padStart(2, "0")}
                </span>

                <span class="edit-video-type">
                    ${formatText(video.type)}
                </span>

                <button
                    class="video-play-button"
                    type="button"
                    aria-label="Play ${escapeHTML(video.title)}"
                >
                    ▶
                </button>

            </div>

            <div class="short-edit-info">

                <div>

                    <span class="short-edit-category">
                        SHORT FORM
                    </span>

                    <h4 class="short-edit-title">
                        ${escapeHTML(video.title)}
                    </h4>

                </div>

                <span class="short-edit-arrow">
                    ↗
                </span>

            </div>

        `;


        initializeYouTubeCard(article);

        return article;

    }


    /* =========================================
       CREATE LONG CARD
    ========================================= */

    function createLongCard(video, index) {

        const videoID = getYouTubeID(video.youtube);

        if (!videoID) {

            console.warn(
                "Invalid YouTube URL:",
                video.title
            );

            return null;

        }

        const article =
            document.createElement("article");

        article.className =
            "long-edit-card";


        article.innerHTML = `

            <div class="long-edit-media youtube-media">

                <iframe
                    src="${getYouTubeEmbedURL(videoID)}"
                    title="${escapeHTML(video.title)}"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowfullscreen
                    referrerpolicy="strict-origin-when-cross-origin"
                ></iframe>

                <div class="long-edit-overlay"></div>

                <span class="edit-video-number">
                    ${String(index + 1).padStart(2, "0")}
                </span>

                <span class="edit-video-type">
                    ${formatText(video.type)}
                </span>

                <button
                    class="video-play-button"
                    type="button"
                    aria-label="Play ${escapeHTML(video.title)}"
                >
                    ▶
                </button>

            </div>

            <div class="long-edit-info">

                <div>

                    <span class="long-edit-category">
                        LONG FORM
                    </span>

                    <h4 class="long-edit-title">
                        ${escapeHTML(video.title)}
                    </h4>

                </div>

                <span class="long-edit-arrow">
                    ↗
                </span>

            </div>

        `;


        initializeYouTubeCard(article);

        return article;

    }


    /* =========================================
       INITIALIZE YOUTUBE CARD
    ========================================= */

    function initializeYouTubeCard(card) {

        const iframe =
            card.querySelector("iframe");

        const button =
            card.querySelector(".video-play-button");

        const media =
            card.querySelector(
                ".short-edit-media, .long-edit-media"
            );

        if (!iframe || !button || !media) {
            return;
        }


        /* =====================================
           PLAY BUTTON
        ===================================== */

        button.addEventListener("click", event => {

            event.preventDefault();
            event.stopPropagation();

            // Pause other active YouTube embeds
            pauseOtherYouTubeVideos(iframe);

            // Enable autoplay when user clicks
            const currentSrc = iframe.src;

            iframe.src = currentSrc.replace(
                "autoplay=0",
                "autoplay=1"
            );

            // Activate iframe interaction
            card.classList.add("youtube-active");

            // Hide overlay button after activation
            button.style.display = "none";

        });


        /* =====================================
           IFRAME INTERACTION
        ===================================== */

        iframe.addEventListener("mouseenter", () => {

            card.classList.add("youtube-hover");

        });

        iframe.addEventListener("mouseleave", () => {

            card.classList.remove("youtube-hover");

        });

    }


    /* =========================================
       PAUSE OTHER YOUTUBE VIDEOS
    ========================================= */

    function pauseOtherYouTubeVideos(currentIframe) {

    const allIframes = document.querySelectorAll(
        "#shortEdits iframe, #longEdits iframe"
    );

    allIframes.forEach(iframe => {

        if (iframe !== currentIframe) {

            const player = iframe.youtubePlayer;

            if (player && typeof player.pauseVideo === "function") {
                player.pauseVideo();
            }

            const card = iframe.closest(
                ".short-edit-card, .long-edit-card"
            );

            if (card) {
                card.classList.remove("youtube-active");
            }
        }

    });

}


    /* =========================================
       SHORT VIDEO WIDTH
    ========================================= */

    function setShortVideoWidth(card) {

        const screenWidth =
            window.innerWidth;

        let width;

        if (screenWidth > 900) {

            width = 205;

        } else {

            width = 175;

        }

        card.style.width =
            `${width}px`;

    }


    /* =========================================
       LONG VIDEO WIDTH
    ========================================= */

    function setLongVideoWidth(card) {

        const media =
            card.querySelector(".long-edit-media");

        if (!media) return;

        media.style.width = "100%";

    }


    /* =========================================
       TEXT HELPERS
    ========================================= */

    function formatText(value) {

        if (typeof value !== "string") {
            return "";
        }

        return value
            .replace(/-/g, " ")
            .toUpperCase();

    }


    /* =========================================
       ESCAPE HTML
    ========================================= */

    function escapeHTML(value) {

        if (typeof value !== "string") {
            return "";
        }

        return value
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");

    }


    /* =========================================
       INITIALIZE
    ========================================= */

    loadPortfolioVideos();

});
