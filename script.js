(function (global) {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {
        const modal = global.PortfolioModal ? global.PortfolioModal.init() : null;

        if (global.PortfolioProjects) {
            global.PortfolioProjects.init(modal);
        }

        if (global.PortfolioSections) {
            global.PortfolioSections.init();
        }

        const heroCanvasController = global.PortfolioHeroCanvas
            ? global.PortfolioHeroCanvas.init()
            : null;

        if (global.PortfolioHeroVideo) {
            global.PortfolioHeroVideo.init(heroCanvasController);
        }

        if (global.PortfolioUI) {
            global.PortfolioUI.init();
        }
    });
})(window);
