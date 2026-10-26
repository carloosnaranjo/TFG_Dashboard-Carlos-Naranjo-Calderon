import { Config, AppState } from './state.js';
import { Playback } from './playback.js';
import { App } from './app.js';

export const METRIC_BLOCKS = [
    {
        id: 'general',
        title: 'Métricas Generales',
        isAvailable: () => true
    },
    {
        id: 'effector',
        title: () => AppState.currentView === 'head' ? 'Métricas de la Cabeza' : `Métricas de la ${AppState.handLabel.replace(/\b\w/g, c => c.toUpperCase())}`,
        isAvailable: () => true
    },
    {
        id: 'game',
        title: () => AppState.gameMode ? `Métricas de Juego: ${AppState.gameMode}` : 'Métricas de Juego',
        isAvailable: () => Boolean(AppState.gameMode)
    }
];

export const METRIC_DEFINITIONS = [
    // --- 1. MÉTRICAS GENERALES ---
    {
        id: 'headDisp',
        block: 'general',
        label: 'Despl. Cabeza',
        value: (m) => `${m.headDisp.toFixed(3)}<span class="metric-unit">m</span>`
    },
    {
        id: 'handDisp',
        block: 'general',
        label: () => `Despl. ${AppState.handLabel.replace(/\b\w/g, c => c.toUpperCase())}`,
        value: (m) => `${m.monoHandDist.toFixed(3)}<span class="metric-unit">m</span>`
    },
    {
        id: 'compRatio',
        block: 'general',
        label: 'Implicación de Tronco',
        value: (m) => `${m.compRatio.toFixed(1)}<span class="metric-unit">%</span>`
    },

    // --- 2. MÉTRICAS ESPECÍFICAS DE CABEZA / MANO ---
    {
        id: 'volume',
        block: 'effector',
        label: 'Volumen ROM',
        value: (m) => `${m.volume.toFixed(5)}<span class="metric-unit">m³</span>`,
        targets: ['head', 'hand']
    },
    {
        id: 'xRange',
        block: 'effector',
        label: 'Rango X',
        value: (m) => `${m.xRange.toFixed(3)}<span class="metric-unit">m</span>`,
        targets: ['head', 'hand']
    },
    {
        id: 'yRange',
        block: 'effector',
        label: 'Rango Y',
        value: (m) => `${m.yRange.toFixed(3)}<span class="metric-unit">m</span>`,
        targets: ['head', 'hand']
    },
    {
        id: 'zRange',
        block: 'effector',
        label: 'Rango Z',
        value: (m) => `${m.zRange.toFixed(3)}<span class="metric-unit">m</span>`,
        targets: ['head', 'hand']
    },
    {
        id: 'avgVelocity',
        block: 'effector',
        label: 'Velocidad Media',
        value: (m) => `${m.avgVelocity.toFixed(3)}<span class="metric-unit">m/s</span>`,
        targets: ['head', 'hand']
    },
    {
        id: 'tortuosity',
        block: 'effector',
        label: 'Tortuosidad',
        value: (m) => m.tortuosity.toFixed(2),
        targets: ['hand'],
        visible: (m) => m.tortuosity !== null && m.tortuosity !== undefined
    },
    {
        id: 'velPeaks',
        block: 'effector',
        label: 'Picos de Velocidad',
        value: (m) => `${m.velPeaks}`,
        targets: ['head', 'hand']
    },

    // --- 3. MÉTRICAS ESPECÍFICAS DE JUEGO ---
    // Balloons
    {
        id: 'balloonsReal',
        block: 'game',
        gameModes: ['Balloons'],
        label: 'Globos generados reales',
        value: (m) => m.balloonsReal !== undefined ? `${m.balloonsReal}` : (m.balloonsTotal !== undefined ? `${m.balloonsTotal}` : '-')
    },
    {
        id: 'balloonsValid',
        block: 'game',
        gameModes: ['Balloons'],
        label: 'Globos generados válidos',
        value: (m) => m.balloonsValid !== undefined ? `${m.balloonsValid}` : '-'
    },
    {
        id: 'balloonsHit',
        block: 'game',
        gameModes: ['Balloons'],
        label: 'Aciertos',
        value: (m) => m.balloonsHit !== undefined ? `${m.balloonsHit}` : '-'
    },
    {
        id: 'balloonsMissed',
        block: 'game',
        gameModes: ['Balloons'],
        label: 'Fallos',
        value: (m) => m.balloonsMissed !== undefined ? `${m.balloonsMissed}` : '-'
    },
    {
        id: 'balloonsHitRate',
        block: 'game',
        gameModes: ['Balloons'],
        label: 'Tasa de acierto',
        value: (m) => m.balloonsHitRate !== undefined ? `${m.balloonsHitRate.toFixed(1)}<span class="metric-unit">%</span>` : '-'
    },
    {
        id: 'balloonsAvgReload',
        block: 'game',
        gameModes: ['Balloons'],
        label: 'Tiempo medio de recarga',
        value: (m) => (m.balloonsAvgReload !== null && m.balloonsAvgReload !== undefined)
            ? `${m.balloonsAvgReload.toFixed(3)}<span class="metric-unit">s</span>`
            : '-'
    },
    {
        id: 'balloonsMedianReload',
        block: 'game',
        gameModes: ['Balloons'],
        label: 'Mediana de recarga',
        value: (m) => (m.balloonsMedianReload !== null && m.balloonsMedianReload !== undefined)
            ? `${m.balloonsMedianReload.toFixed(3)}<span class="metric-unit">s</span>`
            : '-'
    },
    {
        id: 'balloonsStdReload',
        block: 'game',
        gameModes: ['Balloons'],
        label: 'Desv. estándar de recarga',
        value: (m) => (m.balloonsStdReload !== null && m.balloonsStdReload !== undefined)
            ? `±${m.balloonsStdReload.toFixed(3)}<span class="metric-unit">s</span>`
            : '-'
    },
    {
        id: 'balloonsObjective',
        block: 'game',
        gameModes: ['Balloons'],
        label: 'Objetivo',
        value: (m) => m.balloonsObjective
            ? `<span style="color: var(--accent-color);">Alcanzado</span>`
            : `<span style="color: #f87171;">No alcanzado</span>`
    },

    // Rings
    {
        id: 'ringsReal',
        block: 'game',
        gameModes: ['Rings'],
        label: 'Aros generados reales',
        value: (m) => m.ringsReal !== undefined ? `${m.ringsReal}` : '-'
    },
    {
        id: 'ringsValid',
        block: 'game',
        gameModes: ['Rings'],
        label: 'Aros generados válidos',
        value: (m) => m.ringsValid !== undefined ? `${m.ringsValid}` : '-'
    },
    {
        id: 'ringsHit',
        block: 'game',
        gameModes: ['Rings'],
        label: 'Aciertos',
        value: (m) => m.ringsHit !== undefined ? `${m.ringsHit}` : '-'
    },
    {
        id: 'ringsMissed',
        block: 'game',
        gameModes: ['Rings'],
        label: 'Fallos',
        value: (m) => m.ringsMissed !== undefined ? `${m.ringsMissed}` : '-'
    },
    {
        id: 'ringsHitRate',
        block: 'game',
        gameModes: ['Rings'],
        label: 'Tasa de acierto',
        value: (m) => m.ringsHitRate !== undefined ? `${m.ringsHitRate.toFixed(1)}<span class="metric-unit">%</span>` : '-'
    },
    {
        id: 'ringsAvgOffset',
        block: 'game',
        gameModes: ['Rings'],
        label: 'Offset medio de impacto',
        value: (m) => (m.ringsAvgOffset !== null && m.ringsAvgOffset !== undefined)
            ? `${m.ringsAvgOffset.toFixed(4)}<span class="metric-unit">m</span>`
            : '-'
    },
    {
        id: 'ringsMedianOffset',
        block: 'game',
        gameModes: ['Rings'],
        label: 'Mediana de offset',
        value: (m) => (m.ringsMedianOffset !== null && m.ringsMedianOffset !== undefined)
            ? `${m.ringsMedianOffset.toFixed(4)}<span class="metric-unit">m</span>`
            : '-'
    },
    {
        id: 'ringsStdOffset',
        block: 'game',
        gameModes: ['Rings'],
        label: 'Desv. estándar de offset',
        value: (m) => (m.ringsStdOffset !== null && m.ringsStdOffset !== undefined)
            ? `±${m.ringsStdOffset.toFixed(4)}<span class="metric-unit">m</span>`
            : '-'
    },
    {
        id: 'ringsObjective',
        block: 'game',
        gameModes: ['Rings'],
        label: 'Objetivo',
        value: (m) => m.ringsObjective
            ? `<span style="color: var(--accent-color);">Alcanzado</span>`
            : `<span style="color: #f87171;">No alcanzado</span>`
    },

    // RingCatch
    {
        id: 'rcReal',
        block: 'game',
        gameModes: ['RingCatch'],
        label: 'Aros generados reales',
        value: (m) => m.rcReal !== undefined ? `${m.rcReal}` : '-'
    },
    {
        id: 'rcValid',
        block: 'game',
        gameModes: ['RingCatch'],
        label: 'Aros generados válidos',
        value: (m) => m.rcValid !== undefined ? `${m.rcValid}` : '-'
    },
    {
        id: 'rcHit',
        block: 'game',
        gameModes: ['RingCatch'],
        label: 'Aciertos',
        value: (m) => m.rcHit !== undefined ? `${m.rcHit}` : '-'
    },
    {
        id: 'rcMissed',
        block: 'game',
        gameModes: ['RingCatch'],
        label: 'Fallos',
        value: (m) => m.rcMissed !== undefined ? `${m.rcMissed}` : '-'
    },
    {
        id: 'rcHitRate',
        block: 'game',
        gameModes: ['RingCatch'],
        label: 'Tasa de acierto',
        value: (m) => m.rcHitRate !== undefined ? `${m.rcHitRate.toFixed(1)}<span class="metric-unit">%</span>` : '-'
    },
    {
        id: 'rcAvgDistance',
        block: 'game',
        gameModes: ['RingCatch'],
        label: 'Distancia media de captura',
        value: (m) => (m.rcAvgDistance !== null && m.rcAvgDistance !== undefined)
            ? `${m.rcAvgDistance.toFixed(4)}<span class="metric-unit">m</span>`
            : '-'
    },
    {
        id: 'rcMedianDistance',
        block: 'game',
        gameModes: ['RingCatch'],
        label: 'Mediana de distancia',
        value: (m) => (m.rcMedianDistance !== null && m.rcMedianDistance !== undefined)
            ? `${m.rcMedianDistance.toFixed(4)}<span class="metric-unit">m</span>`
            : '-'
    },
    {
        id: 'rcStdDistance',
        block: 'game',
        gameModes: ['RingCatch'],
        label: 'Desv. estándar de distancia',
        value: (m) => (m.rcStdDistance !== null && m.rcStdDistance !== undefined)
            ? `±${m.rcStdDistance.toFixed(4)}<span class="metric-unit">m</span>`
            : '-'
    },
    {
        id: 'rcAvgHeight',
        block: 'game',
        gameModes: ['RingCatch'],
        label: 'Altura media de captura',
        value: (m) => (m.rcAvgHeight !== null && m.rcAvgHeight !== undefined)
            ? `${m.rcAvgHeight.toFixed(4)}<span class="metric-unit">m</span>`
            : '-'
    },
    {
        id: 'rcMedianHeight',
        block: 'game',
        gameModes: ['RingCatch'],
        label: 'Mediana de altura',
        value: (m) => (m.rcMedianHeight !== null && m.rcMedianHeight !== undefined)
            ? `${m.rcMedianHeight.toFixed(4)}<span class="metric-unit">m</span>`
            : '-'
    },
    {
        id: 'rcObjective',
        block: 'game',
        gameModes: ['RingCatch'],
        label: 'Objetivo',
        value: (m) => m.rcObjective
            ? `<span style="color: var(--accent-color);">Alcanzado</span>`
            : `<span style="color: #f87171;">No alcanzado</span>`
    },

    // Training
    {
        id: 'trainingParries',
        block: 'game',
        gameModes: ['Training'],
        label: 'Paradas totales',
        value: (m) => m.trainingParries !== undefined ? `${m.trainingParries}` : '-'
    },
    {
        id: 'trainingHitsReceived',
        block: 'game',
        gameModes: ['Training'],
        label: 'Golpes recibidos',
        value: (m) => m.trainingHitsReceived !== undefined ? `${m.trainingHitsReceived}` : '-'
    },
    {
        id: 'trainingDefenseRatio',
        block: 'game',
        gameModes: ['Training'],
        label: 'Ratio de defensa',
        value: (m) => m.trainingDefenseRatio !== undefined ? `${m.trainingDefenseRatio.toFixed(1)}<span class="metric-unit">%</span>` : '-'
    },
    {
        id: 'trainingMaxDodge',
        block: 'game',
        gameModes: ['Training'],
        label: 'Pico máximo de esquive',
        value: (m) => (m.trainingMaxDodge !== null && m.trainingMaxDodge !== undefined)
            ? `${m.trainingMaxDodge.toFixed(4)}<span class="metric-unit">m</span>`
            : '-'
    },
    {
        id: 'trainingAvgDodge',
        block: 'game',
        gameModes: ['Training'],
        label: 'Esquive medio de tronco',
        value: (m) => (m.trainingAvgDodge !== null && m.trainingAvgDodge !== undefined)
            ? `${m.trainingAvgDodge.toFixed(4)}<span class="metric-unit">m</span>`
            : '-'
    },
    {
        id: 'trainingMedianDodge',
        block: 'game',
        gameModes: ['Training'],
        label: 'Mediana de esquive',
        value: (m) => (m.trainingMedianDodge !== null && m.trainingMedianDodge !== undefined)
            ? `${m.trainingMedianDodge.toFixed(4)}<span class="metric-unit">m</span>`
            : '-'
    }
];

export const UI = {
    els: {},

    initDOMEvents: () => {
        UI.els = {
            fileInput: document.getElementById('fileInput'),
            uploadSection: document.getElementById('uploadSection'),
            analysisSection: document.getElementById('analysisSection'),
            sidebar: document.getElementById('sidebarNav'),
            metricsContainer: document.getElementById('metricsContainer'),
            posTableBody: document.getElementById('positionTableBody'),
            rotTableBody: document.getElementById('rotationTableBody'),
            frameCounter: document.getElementById('frameCounter'),
            playbackSlider: document.getElementById('playbackSlider'),
            cropStartSlider: document.getElementById('cropStartSlider'),
            cropEndSlider: document.getElementById('cropEndSlider'),
            cropStartVal: document.getElementById('cropStartVal'),
            cropEndVal: document.getElementById('cropEndVal'),
            metricsModal: document.getElementById('metricsModal'),
            rotationModal: document.getElementById('rotationModal'),
            refHandRow: document.getElementById('refHandRow'),
            uploadText: document.getElementById('uploadText')
        };

        const { els } = UI;
        els.uploadSection.addEventListener('click', (e) => {
            if (!['INPUT', 'LABEL', 'SPAN'].includes(e.target.tagName)) els.fileInput.click();
        });
        els.uploadSection.addEventListener('dragover', (e) => { e.preventDefault(); els.uploadSection.classList.add('drag-over'); });
        els.uploadSection.addEventListener('dragleave', () => { els.uploadSection.classList.remove('drag-over'); });
        els.uploadSection.addEventListener('drop', (e) => {
            e.preventDefault();
            els.uploadSection.classList.remove('drag-over');
            if (e.dataTransfer.files.length) App.handleFile(e.dataTransfer.files[0]);
        });
        els.fileInput.addEventListener('change', (e) => {
            if (e.target.files.length) App.handleFile(e.target.files[0]);
        });

        document.addEventListener('keydown', (e) => {
            if (AppState.selectedFrameIndex !== null && !AppState.isPlaying) {
                if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    App.selectFrame(Math.max(0, AppState.selectedFrameIndex - 1), true);
                } else if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    App.selectFrame(Math.min(Config.DISPLAY_LIMIT, AppState.selectedFrameIndex + 1), true);
                }
            }
        });

        window.onclick = (e) => {
            if (e.target == els.metricsModal) UI.closeModal();
            if (e.target == els.rotationModal) UI.closeRotModal();
        };
    },

    setupSidebar: () => {
        UI.els.sidebar.innerHTML = '';
        UI.createNavBtn('Cabeza', 'head', true);
        const handName = AppState.handLabel.replace(/\b\w/g, c => c.toUpperCase());
        UI.createNavBtn(handName, 'hand', false);
        if (UI.els.refHandRow) UI.els.refHandRow.style.display = 'none';
    },

    createNavBtn: (label, target, isActive) => {
        const btn = document.createElement('button');
        btn.className = `nav-button ${isActive ? 'active' : ''}`;
        btn.textContent = label;
        btn.addEventListener('click', () => {
            document.querySelectorAll('.nav-button').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            Playback.stopPlay();
            AppState.currentView = target;
            AppState.selectedFrameIndex = null;
            App.updateView();
        });
        UI.els.sidebar.appendChild(btn);
    },

    getAvailableMetricBlocks: () => {
        return METRIC_BLOCKS.filter(b => b.isAvailable());
    },

    setMetricsSlide: (index) => {
        const available = UI.getAvailableMetricBlocks();
        if (index >= 0 && index < available.length) {
            AppState.currentMetricsSlide = index;
            UI.renderMetrics();
        }
    },

    prevMetricsSlide: () => {
        const available = UI.getAvailableMetricBlocks();
        if (available.length <= 1) return;
        AppState.currentMetricsSlide = (AppState.currentMetricsSlide - 1 + available.length) % available.length;
        UI.renderMetrics();
    },

    nextMetricsSlide: () => {
        const available = UI.getAvailableMetricBlocks();
        if (available.length <= 1) return;
        AppState.currentMetricsSlide = (AppState.currentMetricsSlide + 1) % available.length;
        UI.renderMetrics();
    },

    updateFileInfoBadge: () => {
        const badge = document.getElementById('fileInfoBadge');
        if (!badge) return;
        badge.style.display = 'flex';
        document.getElementById('badgeSubject').textContent = `Sujeto: ${AppState.subjectId}`;
        document.getElementById('badgeGameMode').textContent = AppState.gameMode || '';
        const diffMap = {
            'Easy': 'Fácil',
            'Medium': 'Media',
            'High': 'Alta',
            'Normal': 'Normal',
            'Hard': 'Difícil'
        };
        const diffES = (AppState.difficulty && diffMap[AppState.difficulty]) ? diffMap[AppState.difficulty] : (AppState.difficulty || '');
        document.getElementById('badgeDifficulty').textContent = diffES;
        document.getElementById('badgeHand').textContent = (AppState.handLabel || '').toUpperCase();
    },

    renderMetrics: (m) => {
        if (m) AppState.lastMetrics = m;
        const data = m || AppState.lastMetrics;
        if (!data || !UI.els.metricsContainer) return;

        const availableBlocks = UI.getAvailableMetricBlocks();
        if (availableBlocks.length === 0) return;

        if (AppState.currentMetricsSlide >= availableBlocks.length) {
            AppState.currentMetricsSlide = 0;
        }

        const currentBlock = availableBlocks[AppState.currentMetricsSlide];
        const blockTitle = typeof currentBlock.title === 'function' ? currentBlock.title() : currentBlock.title;

        const metricsForBlock = METRIC_DEFINITIONS.filter(def => {
            if (def.block !== currentBlock.id) return false;
            if (def.targets && !def.targets.includes(AppState.currentView)) return false;
            if (def.gameModes && AppState.gameMode && !def.gameModes.includes(AppState.gameMode)) return false;
            if (def.visible && !def.visible(data, AppState)) return false;
            return true;
        });

        let cardsHTML = '';
        if (metricsForBlock.length > 0) {
            cardsHTML = metricsForBlock.map(def => {
                const label = typeof def.label === 'function' ? def.label(AppState) : def.label;
                const val = def.value(data, AppState);
                return `<div class="metric-card"><div class="metric-label">${label}</div><div class="metric-value">${val}</div></div>`;
            }).join('');
        } else if (currentBlock.id === 'game') {
            const modeName = AppState.gameMode || 'Juego';
            const diffText = AppState.difficulty ? ` (${AppState.difficulty})` : '';
            cardsHTML = `
                <div class="metric-card" style="grid-column: span 2; text-align: center; padding: 0.8rem 0.4rem;">
                    <div class="metric-label">Modo detectado</div>
                    <div class="metric-value" style="color: var(--accent-color); font-size: 0.95rem;">${modeName}${diffText}</div>
                    <div class="metric-unit" style="margin-top: 4px; color: var(--text-muted); font-size: 0.7rem;">
                        Sin métricas específicas configuradas
                    </div>
                </div>
            `;
        } else {
            cardsHTML = `
                <div class="metric-card" style="grid-column: span 2; text-align: center; padding: 0.8rem 0.4rem;">
                    <div class="metric-label">${blockTitle}</div>
                    <div class="metric-value" style="color: var(--text-muted); font-size: 0.8rem;">No hay métricas disponibles</div>
                </div>
            `;
        }

        const dotsHTML = availableBlocks.map((b, idx) => {
            const bTitle = typeof b.title === 'function' ? b.title() : b.title;
            return `<span class="metrics-slider-dot ${idx === AppState.currentMetricsSlide ? 'active' : ''}" 
                          onclick="UI.setMetricsSlide(${idx})" 
                          title="${bTitle}"></span>`;
        }).join('');

        UI.els.metricsContainer.innerHTML = `
            <div class="metrics-slider-header">
                <button class="metrics-slider-nav-btn" onclick="UI.prevMetricsSlide()" title="Anterior">
                    <i class="fas fa-chevron-left"></i>
                </button>
                <div class="metrics-slider-title-wrapper">
                    <span class="metrics-slider-title">${blockTitle}</span>
                    <span class="metrics-slider-counter">${AppState.currentMetricsSlide + 1}/${availableBlocks.length}</span>
                </div>
                <button class="metrics-slider-nav-btn" onclick="UI.nextMetricsSlide()" title="Siguiente">
                    <i class="fas fa-chevron-right"></i>
                </button>
            </div>
            <div class="metrics-grid">
                ${cardsHTML}
            </div>
            <div class="metrics-slider-dots">
                ${dotsHTML}
            </div>
        `;
    },

    renderTables: (prefix) => {
        UI.els.posTableBody.innerHTML = '';
        UI.els.rotTableBody.innerHTML = '';

        const posFrag = document.createDocumentFragment();
        const rotFrag = document.createDocumentFragment();
        const limit = Math.min(AppState.csvData.length, Config.DISPLAY_LIMIT);

        for (let i = 0; i < limit; i++) {
            const row = AppState.csvData[i];
            const f = AppState.allFrames[i];
            const val = (k) => row[k] ? parseFloat(row[k]).toFixed(3) : '-';

            const trP = document.createElement('tr');
            trP.id = `pos-row-${i}`;
            trP.innerHTML = `<td>${f}</td><td>${val(prefix + 'PosX')}</td><td>${val(prefix + 'PosY')}</td><td>${val(prefix + 'PosZ')}</td>`;
            trP.onclick = () => { Playback.pausePlay(); App.selectFrame(i); };
            posFrag.appendChild(trP);

            const trR = document.createElement('tr');
            trR.id = `rot-row-${i}`;
            trR.innerHTML = `<td>${f}</td><td>${val(prefix + 'RotX')}</td><td>${val(prefix + 'RotY')}</td><td>${val(prefix + 'RotZ')}</td>`;
            trR.onclick = () => { Playback.pausePlay(); App.selectFrame(i); };
            rotFrag.appendChild(trR);
        }
        UI.els.posTableBody.appendChild(posFrag);
        UI.els.rotTableBody.appendChild(rotFrag);
    },

    _highlighted: [],

    highlightRow: (index, autoScroll) => {
        UI._highlighted.forEach(tr => tr.classList.remove('selected-row'));
        UI._highlighted = [];
        const pRow = document.getElementById(`pos-row-${index}`);
        const rRow = document.getElementById(`rot-row-${index}`);

        if (pRow) {
            pRow.classList.add('selected-row');
            UI._highlighted.push(pRow);
            if (autoScroll) pRow.scrollIntoView({ block: 'center', behavior: 'auto' });
        }
        if (rRow) {
            rRow.classList.add('selected-row');
            UI._highlighted.push(rRow);
            if (autoScroll) rRow.scrollIntoView({ block: 'center', behavior: 'auto' });
        }
    },

    updatePlaybackSlider: (val, max) => {
        const slider = UI.els.playbackSlider;
        if (parseInt(slider.value) !== val) slider.value = val;
        const pct = (val / max) * 100;
        slider.style.background = `linear-gradient(to right, var(--accent-color) 0%, var(--accent-color) ${pct}%, rgba(255,255,255,0.15) ${pct}%, rgba(255,255,255,0.15) 100%)`;
        UI.els.frameCounter.textContent = AppState.allFrames[val];
    },

    updateTitles: (viewName) => {
        document.getElementById('positionTitle').textContent = `Posición (${viewName})`;
        document.getElementById('rotationTitle').textContent = `Rotación (${viewName})`;
    },

    openModal: () => UI.els.metricsModal.style.display = 'block',
    closeModal: () => UI.els.metricsModal.style.display = 'none',
    openRotModal: () => UI.els.rotationModal.style.display = 'block',
    closeRotModal: () => UI.els.rotationModal.style.display = 'none'
};