(function (global) {
    'use strict';

    function initHeroCanvas() {
        const canvas = document.getElementById('hero-3d-canvas');
        if (!canvas || typeof global.THREE === 'undefined') return;

        const container = canvas.parentElement;
        if (!container) return;

        let renderer;
        try {
            renderer = new global.THREE.WebGLRenderer({
                canvas: canvas,
                alpha: true,
                antialias: true,
                powerPreference: 'low-power'
            });
        } catch (err) {
            return;
        }

        const scene = new global.THREE.Scene();
        const width = Math.max(container.clientWidth, 1);
        const height = Math.max(container.clientHeight, 1);

        const camera = new global.THREE.PerspectiveCamera(42, width / height, 0.1, 100);
        camera.position.z = 5.4;

        renderer.setPixelRatio(Math.min(global.devicePixelRatio || 1, 2));
        renderer.setSize(width, height, false);

        const group = new global.THREE.Group();
        scene.add(group);

        const outerGeo = new global.THREE.IcosahedronGeometry(1.55, 1);
        const outerEdges = new global.THREE.EdgesGeometry(outerGeo);
        const outerMat = new global.THREE.LineBasicMaterial({
            color: 0x818cf8,
            transparent: true,
            opacity: 0.42
        });
        const outerWireframe = new global.THREE.LineSegments(outerEdges, outerMat);
        group.add(outerWireframe);

        const innerGeo = new global.THREE.OctahedronGeometry(0.82, 0);
        const innerEdges = new global.THREE.EdgesGeometry(innerGeo);
        const innerMat = new global.THREE.LineBasicMaterial({
            color: 0x34d399,
            transparent: true,
            opacity: 0.35
        });
        const innerWireframe = new global.THREE.LineSegments(innerEdges, innerMat);
        group.add(innerWireframe);

        const ringGeo = new global.THREE.RingGeometry(2.02, 2.04, 64);
        const ringMat = new global.THREE.MeshBasicMaterial({
            color: 0x6366f1,
            side: global.THREE.DoubleSide,
            transparent: true,
            opacity: 0.22
        });
        const ringMesh = new global.THREE.Mesh(ringGeo, ringMat);
        ringMesh.rotation.x = Math.PI / 2.6;
        group.add(ringMesh);

        let targetRotX = 0.15;
        let targetRotY = 0;
        let rafId = null;

        const motionQuery = global.matchMedia('(prefers-reduced-motion: reduce)');
        let prefersReducedMotion = motionQuery.matches;

        function renderSingleFrame() {
            renderer.render(scene, camera);
        }

        function handlePointerMove(event) {
            if (prefersReducedMotion) return;
            const rect = container.getBoundingClientRect();
            const nx = ((event.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
            const ny = ((event.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
            targetRotY = nx * 0.45;
            targetRotX = ny * 0.3;
        }

        container.addEventListener('pointermove', handlePointerMove, { passive: true });
        container.addEventListener('pointerleave', function () {
            targetRotX = 0.15;
            targetRotY = 0;
        });

        function handleResize() {
            const w = Math.max(container.clientWidth, 1);
            const h = Math.max(container.clientHeight, 1);
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h, false);
            renderSingleFrame();
        }

        if (typeof global.ResizeObserver !== 'undefined') {
            const observer = new global.ResizeObserver(handleResize);
            observer.observe(container);
        } else {
            global.addEventListener('resize', handleResize);
        }

        let externalPause = false;

        function animate() {
            if (externalPause || prefersReducedMotion || document.hidden) {
                rafId = null;
                return;
            }
            rafId = global.requestAnimationFrame(animate);

            outerWireframe.rotation.y += 0.0032;
            outerWireframe.rotation.x += 0.0014;
            innerWireframe.rotation.y -= 0.0045;
            innerWireframe.rotation.z += 0.002;

            group.rotation.x += (targetRotX - group.rotation.x) * 0.05;
            group.rotation.y += (targetRotY - group.rotation.y) * 0.05;

            renderer.render(scene, camera);
        }

        function syncPlayback() {
            if (externalPause || prefersReducedMotion || document.hidden) {
                if (rafId !== null) {
                    global.cancelAnimationFrame(rafId);
                    rafId = null;
                }
                renderSingleFrame();
            } else if (rafId === null) {
                animate();
            }
        }

        motionQuery.addEventListener('change', function (event) {
            prefersReducedMotion = event.matches;
            syncPlayback();
        });

        document.addEventListener('visibilitychange', syncPlayback);

        syncPlayback();

        return {
            setPaused: function (paused) {
                externalPause = Boolean(paused);
                syncPlayback();
            }
        };
    }

    global.PortfolioHeroCanvas = {
        init: initHeroCanvas
    };
})(window);
