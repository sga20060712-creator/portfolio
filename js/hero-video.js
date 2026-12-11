(function (global) {
    'use strict';

    function initHeroVideo(heroCanvasController) {
        const trigger = document.getElementById('hero-media-trigger');
        const previewVideo = document.getElementById('hero-preview-video');
        const badge = document.getElementById('hero-media-badge');
        const expandPill = document.getElementById('hero-media-expand');

        const modal = document.getElementById('video-modal');
        const closeBtn = document.getElementById('video-modal-close-btn');
        const modalVideo = document.getElementById('modal-video-player');
        const modalFallback = document.getElementById('modal-video-fallback');
        const controlsBar = document.getElementById('video-controls-bar');
        const playBtn = document.getElementById('video-play-toggle');
        const muteBtn = document.getElementById('video-mute-toggle');
        const replayBtn = document.getElementById('video-replay-btn');

        if (!trigger || !previewVideo) return;

        const motionQuery = global.matchMedia('(prefers-reduced-motion: reduce)');
        let prefersReducedMotion = motionQuery.matches;
        let videoAvailable = true;
        let lastFocusedElement = null;

        function safePlay(videoEl) {
            if (!videoEl || typeof videoEl.play !== 'function') return;
            const promise = videoEl.play();
            if (promise && typeof promise.catch === 'function') {
                promise.catch(function () {});
            }
        }

        function activateFallback() {
            videoAvailable = false;
            previewVideo.style.display = 'none';
            trigger.classList.add('is-fallback');
            if (badge) badge.textContent = 'three.js · geometric lattice';
            if (expandPill) expandPill.textContent = 'Preview';
            if (heroCanvasController && typeof heroCanvasController.setPaused === 'function') {
                heroCanvasController.setPaused(false);
            }
        }

        function activateVideo() {
            videoAvailable = true;
            previewVideo.style.display = 'block';
            trigger.classList.remove('is-fallback');
            if (badge) badge.textContent = 'canva · motion loop';
            if (expandPill) expandPill.textContent = 'Expand ↗';
            if (heroCanvasController && typeof heroCanvasController.setPaused === 'function') {
                heroCanvasController.setPaused(true);
            }
            if (prefersReducedMotion) {
                previewVideo.pause();
            } else {
                safePlay(previewVideo);
            }
        }

        previewVideo.addEventListener('loadeddata', activateVideo);
        previewVideo.addEventListener('error', activateFallback);

        const previewSource = previewVideo.querySelector('source');
        if (previewSource) {
            previewSource.addEventListener('error', activateFallback);
        }

        if (previewVideo.readyState >= 2 && previewVideo.videoWidth > 0) {
            activateVideo();
        }

        function updatePlayButton() {
            if (!playBtn || !modalVideo) return;
            const isPaused = modalVideo.paused;
            playBtn.textContent = isPaused ? 'Play' : 'Pause';
            playBtn.setAttribute('aria-pressed', isPaused ? 'false' : 'true');
        }

        function updateMuteButton() {
            if (!muteBtn || !modalVideo) return;
            const isMuted = modalVideo.muted;
            muteBtn.textContent = isMuted ? 'Sound: Off' : 'Sound: On';
            muteBtn.setAttribute('aria-pressed', isMuted ? 'false' : 'true');
        }

        function openVideoModal() {
            if (!modal) return;
            lastFocusedElement = document.activeElement;

            previewVideo.pause();

            if (modalVideo && modalFallback && controlsBar) {
                if (videoAvailable) {
                    modalVideo.style.display = 'block';
                    modalFallback.style.display = 'none';
                    controlsBar.style.display = 'flex';
                    modalVideo.muted = true;
                    modalVideo.currentTime = previewVideo.currentTime || 0;
                    safePlay(modalVideo);
                    updatePlayButton();
                    updateMuteButton();
                } else {
                    modalVideo.style.display = 'none';
                    modalFallback.style.display = 'grid';
                    controlsBar.style.display = 'none';
                }
            }

            modal.classList.add('is-open');
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';

            if (closeBtn) {
                closeBtn.focus();
            }
        }

        function closeVideoModal() {
            if (!modal || !modal.classList.contains('is-open')) return;

            if (modalVideo) {
                modalVideo.pause();
                modalVideo.muted = true;
                updatePlayButton();
                updateMuteButton();
            }

            modal.classList.remove('is-open');
            modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';

            if (videoAvailable && !prefersReducedMotion) {
                safePlay(previewVideo);
            }

            if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
                lastFocusedElement.focus();
            }
        }

        trigger.addEventListener('click', openVideoModal);
        trigger.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openVideoModal();
            }
        });

        if (closeBtn) {
            closeBtn.addEventListener('click', closeVideoModal);
        }

        if (modal) {
            modal.addEventListener('click', function (event) {
                if (event.target === modal) {
                    closeVideoModal();
                }
            });
        }

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && modal && modal.classList.contains('is-open')) {
                closeVideoModal();
            }
        });

        if (playBtn && modalVideo) {
            playBtn.addEventListener('click', function () {
                if (modalVideo.paused) {
                    safePlay(modalVideo);
                } else {
                    modalVideo.pause();
                }
            });
            modalVideo.addEventListener('play', updatePlayButton);
            modalVideo.addEventListener('pause', updatePlayButton);
        }

        if (muteBtn && modalVideo) {
            muteBtn.addEventListener('click', function () {
                modalVideo.muted = !modalVideo.muted;
                updateMuteButton();
            });
        }

        if (replayBtn && modalVideo) {
            replayBtn.addEventListener('click', function () {
                modalVideo.currentTime = 0;
                safePlay(modalVideo);
                updatePlayButton();
            });
        }

        if (modalVideo) {
            const modalSource = modalVideo.querySelector('source');
            const handleModalError = function () {
                if (modalVideo) modalVideo.style.display = 'none';
                if (modalFallback) modalFallback.style.display = 'grid';
                if (controlsBar) controlsBar.style.display = 'none';
            };
            modalVideo.addEventListener('error', handleModalError);
            if (modalSource) modalSource.addEventListener('error', handleModalError);
        }

        motionQuery.addEventListener('change', function (event) {
            prefersReducedMotion = event.matches;
            if (!videoAvailable) return;
            if (prefersReducedMotion) {
                previewVideo.pause();
            } else if (!modal || !modal.classList.contains('is-open')) {
                safePlay(previewVideo);
            }
        });
    }

    global.PortfolioHeroVideo = {
        init: initHeroVideo
    };
})(window);
