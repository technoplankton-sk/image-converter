document.addEventListener('DOMContentLoaded', () => {
    const FIREBASE_CONFIG = {
        apiKey: 'AIzaSyCnM_zVn2CGwP6KAoJm3CIdD5UvVRiuVbU',
        authDomain: 'universal-image-converte-847b3.firebaseapp.com',
        databaseURL: 'https://universal-image-converte-847b3-default-rtdb.firebaseio.com',
        projectId: 'universal-image-converte-847b3',
        appId: '1:37780013185:web:a288e3a7366b8d47e94d80'
    };

    // Словарь переводов RU / EN
    const I18N = {
        ru: {
            pageTitle: 'Бесплатный онлайн конвертер и сжиматель изображений — JPG, PNG, WEBP, AVIF, HEIC, SVG, ICO',
            mainTitle: 'Конвертер и сжиматель картинок',
            freeBadge: '100% Бесплатно • Без регистрации',
            themeLight: 'Светлая тема',
            themeDark: 'Тёмная тема',
            subtitle: 'Полностью бесплатная локальная обработка прямо в браузере без загрузки файлов на сервер. Поддержка JPG, PNG, WEBP, AVIF, HEIC, SVG, TIFF, BMP, GIF, ICO.',
            dropTitle: 'Перетащите изображения сюда или нажмите для выбора',
            dropDesc: 'Можно закинуть сразу пачку разных форматов или вставить картинку из буфера (Ctrl + V)',
            selectFiles: 'Выбрать файлы',
            labelFormat: 'Целевой формат:',
            optWebp: 'WEBP (для сайтов, компактный)',
            optJpg: 'JPG (универсальный)',
            optPng: 'PNG (без потерь, с прозрачностью)',
            optAvif: 'AVIF (максимальное сжатие)',
            optIco: 'ICO (фавиконка для сайта)',
            optBmp: 'BMP (растр без сжатия)',
            labelQuality: 'Качество сжатия:',
            labelMaxWidth: 'Макс. ширина (px, пусто = оригинал):',
            phMaxWidth: 'Например: 1200',
            labelTargetKb: 'Сжать до веса (КБ, опционально):',
            phTargetKb: 'Например: 60',
            transformLabel: 'Поворот и отражение (для всех):',
            btnFlipH: '⇄ По горизонтали',
            btnFlipV: '⇅ По вертикали',
            btnReset: 'Сбросить',
            labelBgColor: 'Фон для прозрачных картинок (для JPG / BMP):',
            labelIcoSize: 'Размер иконки ICO:',
            autoRecalc: 'Автопересчёт при изменении настроек',
            btnReprocess: 'Пересчитать все',
            btnDownloadAll: 'Скачать всё (ZIP)',
            btnClearAll: 'Очистить список',
            zipBuilding: 'Сборка ZIP...',
            origSize: 'Исходный размер:',
            processing: 'Обработка...',
            btnRemove: 'Удалить',
            btnDownload: 'Скачать',
            rotTag: 'Поворот',
            flipHTag: 'Отражено по гориз.',
            flipVTag: 'Отражено по верт.',
            modalInfoTpl: 'Разрешение: {w}×{h} px | Размер: {size}',
            seoTitle: 'О бесплатном онлайн-конвертере и компрессоре изображений',
            seoIntro: 'Этот инструмент создан для быстрой, безопасной и полностью бесплатной работы с картинками. В отличие от обычных онлайн-сервисов, здесь нет платных подписок, водяных знаков, регистрации и ограничений на количество файлов.',
            seoCard1Title: '🔒 100% приватность без сервера',
            seoCard1Text: 'Все фотографии обрабатываются локально в памяти вашего браузера. Ваши личные снимки, документы и макеты никуда не отправляются и не сохраняются в облаке.',
            seoCard2Title: '🔄 Поддержка всех популярных форматов',
            seoCard2Text: 'Конвертируйте фото с iPhone (HEIC/HEIF), векторные SVG, WEBP, AVIF, TIFF, BMP, GIF, PNG и JPG в нужный формат или создавайте готовые иконки favicon.ico для сайтов.',
            seoCard3Title: '⚡ Сжатие до точного веса в КБ',
            seoCard3Text: 'Укажите лимит размера (например, 60 КБ для сайта или доски объявлений), и алгоритм автоматически подберёт оптимальное качество сжатия для всей пачки файлов.',
            sizes: ['Б', 'КБ', 'МБ', 'ГБ']
        },
        en: {
            pageTitle: 'Free Online Image Converter & Compressor — JPG, PNG, WEBP, AVIF, HEIC, SVG, ICO',
            mainTitle: 'Image Converter & Compressor',
            freeBadge: '100% Free • No Registration',
            themeLight: 'Light theme',
            themeDark: 'Dark theme',
            subtitle: 'Completely free local processing right in your browser with zero server uploads. Supports JPG, PNG, WEBP, AVIF, HEIC, SVG, TIFF, BMP, GIF, ICO.',
            dropTitle: 'Drag & drop images here or click to select',
            dropDesc: 'Drop a batch of mixed formats at once or paste an image from clipboard (Ctrl + V)',
            selectFiles: 'Select files',
            labelFormat: 'Target format:',
            optWebp: 'WEBP (compact, best for web)',
            optJpg: 'JPG (universal)',
            optPng: 'PNG (lossless, with transparency)',
            optAvif: 'AVIF (maximum compression)',
            optIco: 'ICO (website favicon)',
            optBmp: 'BMP (uncompressed raster)',
            labelQuality: 'Compression quality:',
            labelMaxWidth: 'Max width (px, empty = original):',
            phMaxWidth: 'Example: 1200',
            labelTargetKb: 'Compress to target size (KB, optional):',
            phTargetKb: 'Example: 60',
            transformLabel: 'Rotate & flip (all images):',
            btnFlipH: '⇄ Flip horizontal',
            btnFlipV: '⇅ Flip vertical',
            btnReset: 'Reset',
            labelBgColor: 'Background for transparent images (JPG / BMP):',
            labelIcoSize: 'ICO icon size:',
            autoRecalc: 'Auto-recalculate on settings change',
            btnReprocess: 'Reprocess all',
            btnDownloadAll: 'Download all (ZIP)',
            btnClearAll: 'Clear list',
            zipBuilding: 'Building ZIP...',
            origSize: 'Original size:',
            processing: 'Processing...',
            btnRemove: 'Remove',
            btnDownload: 'Download',
            rotTag: 'Rotated',
            flipHTag: 'Flipped H',
            flipVTag: 'Flipped V',
            modalInfoTpl: 'Resolution: {w}×{h} px | Size: {size}',
            seoTitle: 'About Free Online Image Converter & Compressor',
            seoIntro: 'This tool is built for fast, private, and 100% free image conversion and compression. Unlike typical online converters, there are no paid subscriptions, watermarks, sign-ups, or file limits.',
            seoCard1Title: '🔒 100% Private — No Server Uploads',
            seoCard1Text: 'All images are processed locally inside your browser memory. Your personal photos, documents, and designs never leave your device.',
            seoCard2Title: '🔄 All Popular Formats Supported',
            seoCard2Text: 'Convert iPhone photos (HEIC/HEIF), vector SVG, WEBP, AVIF, TIFF, BMP, GIF, PNG, and JPG, or generate ready-to-use favicon.ico icons for your website.',
            seoCard3Title: '⚡ Compress to Exact File Size in KB',
            seoCard3Text: 'Set a target size limit (for example, 60 KB for websites or listings) and the algorithm automatically finds the optimal quality for your entire batch.',
            sizes: ['B', 'KB', 'MB', 'GB']
        }
    };

    // Определение языка: сохранённый выбор или автоопределение по языку браузера
    function detectInitialLang() {
        const saved = localStorage.getItem('converter_lang');
        if (saved === 'ru' || saved === 'en') return saved;
        const navLang = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
        const ruGroup = ['ru', 'uk', 'be', 'kk'];
        return ruGroup.some(code => navLang.startsWith(code)) ? 'ru' : 'en';
    }

    let currentLang = detectInitialLang();

    const langToggle = document.getElementById('langToggle');
    const langText = document.getElementById('langText');
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const themeText = document.getElementById('themeText');

    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('fileInput');
    const selectBtn = document.getElementById('selectBtn');
    const outputFormat = document.getElementById('outputFormat');
    const qualityRange = document.getElementById('qualityRange');
    const qualityValue = document.getElementById('qualityValue');
    const qualityGroup = document.getElementById('qualityGroup');
    const qualityMinus = document.getElementById('qualityMinus');
    const qualityPlus = document.getElementById('qualityPlus');
    const maxWidthInput = document.getElementById('maxWidth');
    const targetKbInput = document.getElementById('targetKb');
    const bgColorRow = document.getElementById('bgColorRow');
    const bgColorInput = document.getElementById('bgColor');
    const icoSizeRow = document.getElementById('icoSizeRow');
    const icoSizeSelect = document.getElementById('icoSize');
    const autoRecalcCheck = document.getElementById('autoRecalcCheck');
    const reprocessBtn = document.getElementById('reprocessBtn');
    const downloadAllBtn = document.getElementById('downloadAllBtn');
    const clearAllBtn = document.getElementById('clearAllBtn');
    const fileList = document.getElementById('fileList');

    const rotateLeftAllBtn = document.getElementById('rotateLeftAll');
    const rotateRightAllBtn = document.getElementById('rotateRightAll');
    const flipHAllBtn = document.getElementById('flipHAll');
    const flipVAllBtn = document.getElementById('flipVAll');
    const resetTransformAllBtn = document.getElementById('resetTransformAll');

    const previewModal = document.getElementById('previewModal');
    const modalClose = document.getElementById('modalClose');
    const modalTitle = document.getElementById('modalTitle');
    const modalImg = document.getElementById('modalImg');
    const modalInfo = document.getElementById('modalInfo');

    let items = [];
    let idCounter = 1;
    let autoRecalcTimer = null;

    function t(key) {
        return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
    }

    function applyLanguage(lang) {
        currentLang = lang;
        document.documentElement.lang = lang;
        document.title = t('pageTitle');
        langText.textContent = lang === 'ru' ? 'EN' : 'RU';

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            el.textContent = t(key);
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            el.placeholder = t(key);
        });

        // Обновляем текст кнопки темы с учётом текущего режима
        const isLight = document.body.classList.contains('light-theme');
        themeText.textContent = isLight ? t('themeDark') : t('themeLight');

        // Перерисовываем карточки файлов на новом языке
        items.forEach(item => updateItemCard(item));
    }

    langToggle.addEventListener('click', () => {
        const nextLang = currentLang === 'ru' ? 'en' : 'ru';
        localStorage.setItem('converter_lang', nextLang);
        applyLanguage(nextLang);
    });

    // --- Аналитика посещений через анонимную авторизацию Firebase ---
    trackVisitor();

    async function getAnonymousIdToken() {
        if (!FIREBASE_CONFIG.apiKey) return null;
        try {
            const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${encodeURIComponent(FIREBASE_CONFIG.apiKey)}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ returnSecureToken: true })
            });
            if (!res.ok) return null;
            const data = await res.json();
            return data.idToken || null;
        } catch (_) {
            return null;
        }
    }

    async function trackVisitor() {
        if (sessionStorage.getItem('visit_logged')) return;
        sessionStorage.setItem('visit_logged', '1');

        let country = 'Unknown';
        let countryCode = 'UN';
        let city = '';

        try {
            const res = await fetch('https://ipwho.is/');
            if (res.ok) {
                const geo = await res.json();
                if (geo && geo.success !== false) {
                    country = geo.country || 'Unknown';
                    countryCode = geo.country_code || 'UN';
                    city = geo.city || '';
                }
            }
        } catch (e) {
            try {
                country = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Unknown';
            } catch (_) {}
        }

        const visitRecord = {
            timestamp: Date.now(),
            dateStr: new Date().toLocaleString('ru-RU'),
            country: country,
            countryCode: countryCode,
            city: city,
            language: navigator.language || '',
            device: /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? 'Мобильный' : 'ПК',
            referrer: document.referrer || 'Прямой заход'
        };

        try {
            const localVisits = JSON.parse(localStorage.getItem('local_visits_log') || '[]');
            localVisits.push(visitRecord);
            if (localVisits.length > 500) localVisits.shift();
            localStorage.setItem('local_visits_log', JSON.stringify(localVisits));
        } catch (_) {}

        const idToken = await getAnonymousIdToken();
        if (idToken && FIREBASE_CONFIG.databaseURL) {
            const cleanUrl = FIREBASE_CONFIG.databaseURL.replace(/\/+$/, '');
            try {
                await fetch(`${cleanUrl}/visits.json?auth=${encodeURIComponent(idToken)}`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(visitRecord)
                });
            } catch (_) {}
        }
    }

    // --- Переключение светлой и темной темы ---
    function applyTheme(isLight) {
        if (isLight) {
            document.body.classList.add('light-theme');
            themeIcon.textContent = '🌙';
            themeText.textContent = t('themeDark');
        } else {
            document.body.classList.remove('light-theme');
            themeIcon.textContent = '☀️';
            themeText.textContent = t('themeLight');
        }
    }

    const savedTheme = localStorage.getItem('converter_theme');
    applyTheme(savedTheme === 'light');
    applyLanguage(currentLang);

    themeToggle.addEventListener('click', () => {
        const isCurrentlyLight = document.body.classList.contains('light-theme');
        const nextIsLight = !isCurrentlyLight;
        applyTheme(nextIsLight);
        localStorage.setItem('converter_theme', nextIsLight ? 'light' : 'dark');
    });

    // --- Автоматический пересчет с debounce ---
    function scheduleAutoReprocess(delay = 250) {
        if (!autoRecalcCheck.checked || items.length === 0) return;
        clearTimeout(autoRecalcTimer);
        autoRecalcTimer = setTimeout(async () => {
            for (const item of items) {
                if (item.decodedImage) {
                    await processItem(item);
                }
            }
            updateGlobalButtons();
        }, delay);
    }

    function updateQuality(newVal) {
        const min = parseInt(qualityRange.min, 10);
        const max = parseInt(qualityRange.max, 10);
        const clamped = Math.max(min, Math.min(max, newVal));
        qualityRange.value = clamped;
        qualityValue.textContent = `${clamped}%`;
        scheduleAutoReprocess(180);
    }

    qualityRange.addEventListener('input', () => {
        qualityValue.textContent = `${qualityRange.value}%`;
        scheduleAutoReprocess(180);
    });

    qualityMinus.addEventListener('click', (e) => {
        const step = e.shiftKey ? 5 : 1;
        updateQuality(parseInt(qualityRange.value, 10) - step);
    });

    qualityPlus.addEventListener('click', (e) => {
        const step = e.shiftKey ? 5 : 1;
        updateQuality(parseInt(qualityRange.value, 10) + step);
    });

    outputFormat.addEventListener('change', () => {
        const fmt = outputFormat.value;
        const supportsQuality = (fmt === 'image/webp' || fmt === 'image/jpeg' || fmt === 'image/avif');
        qualityGroup.style.opacity = supportsQuality ? '1' : '0.4';
        qualityRange.disabled = !supportsQuality;
        qualityMinus.disabled = !supportsQuality;
        qualityPlus.disabled = !supportsQuality;

        bgColorRow.style.display = (fmt === 'image/jpeg' || fmt === 'image/bmp') ? 'flex' : 'none';
        icoSizeRow.style.display = (fmt === 'image/x-icon') ? 'flex' : 'none';
        scheduleAutoReprocess(100);
    });

    maxWidthInput.addEventListener('input', () => scheduleAutoReprocess(350));
    targetKbInput.addEventListener('input', () => scheduleAutoReprocess(400));
    bgColorInput.addEventListener('input', () => scheduleAutoReprocess(180));
    icoSizeSelect.addEventListener('change', () => scheduleAutoReprocess(100));

    // --- Массовый поворот и отражение ---
    rotateLeftAllBtn.addEventListener('click', async () => {
        for (const item of items) {
            item.rotate = (item.rotate - 90 + 360) % 360;
            if (item.decodedImage) await processItem(item);
        }
        updateGlobalButtons();
    });

    rotateRightAllBtn.addEventListener('click', async () => {
        for (const item of items) {
            item.rotate = (item.rotate + 90) % 360;
            if (item.decodedImage) await processItem(item);
        }
        updateGlobalButtons();
    });

    flipHAllBtn.addEventListener('click', async () => {
        for (const item of items) {
            item.flipH = !item.flipH;
            if (item.decodedImage) await processItem(item);
        }
        updateGlobalButtons();
    });

    flipVAllBtn.addEventListener('click', async () => {
        for (const item of items) {
            item.flipV = !item.flipV;
            if (item.decodedImage) await processItem(item);
        }
        updateGlobalButtons();
    });

    resetTransformAllBtn.addEventListener('click', async () => {
        for (const item of items) {
            item.rotate = 0;
            item.flipH = false;
            item.flipV = false;
            if (item.decodedImage) await processItem(item);
        }
        updateGlobalButtons();
    });

    selectBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        fileInput.click();
    });

    dropZone.addEventListener('click', () => {
        fileInput.click();
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleNewFiles(Array.from(e.target.files));
            fileInput.value = '';
        }
    });

    ['dragenter', 'dragover'].forEach(evtName => {
        dropZone.addEventListener(evtName, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropZone.classList.add('drag-over');
        });
    });

    ['dragleave', 'drop'].forEach(evtName => {
        dropZone.addEventListener(evtName, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropZone.classList.remove('drag-over');
        });
    });

    dropZone.addEventListener('drop', (e) => {
        const droppedFiles = Array.from(e.dataTransfer.files);
        if (droppedFiles.length > 0) {
            handleNewFiles(droppedFiles);
        }
    });

    window.addEventListener('paste', (e) => {
        const clipboardItems = e.clipboardData?.items;
        if (!clipboardItems) return;
        const pastedFiles = [];
        for (const item of clipboardItems) {
            if (item.kind === 'file') {
                const file = item.getAsFile();
                if (file) pastedFiles.push(file);
            }
        }
        if (pastedFiles.length > 0) {
            handleNewFiles(pastedFiles);
        }
    });

    reprocessBtn.addEventListener('click', async () => {
        for (const item of items) {
            if (item.decodedImage) {
                await processItem(item);
            }
        }
        updateGlobalButtons();
    });

    clearAllBtn.addEventListener('click', () => {
        items.forEach(item => {
            if (item.outputUrl) URL.revokeObjectURL(item.outputUrl);
        });
        items = [];
        fileList.innerHTML = '';
        updateGlobalButtons();
    });

    downloadAllBtn.addEventListener('click', async () => {
        const readyItems = items.filter(i => i.status === 'done' && i.outputBlob);
        if (readyItems.length === 0) return;

        downloadAllBtn.disabled = true;
        downloadAllBtn.textContent = t('zipBuilding');

        try {
            const zip = new JSZip();
            const usedNames = new Set();

            for (const item of readyItems) {
                let fileName = item.outputName;
                if (usedNames.has(fileName)) {
                    const dotIdx = fileName.lastIndexOf('.');
                    const base = dotIdx !== -1 ? fileName.slice(0, dotIdx) : fileName;
                    const ext = dotIdx !== -1 ? fileName.slice(dotIdx) : '';
                    let counter = 2;
                    while (usedNames.has(`${base}_${counter}${ext}`)) {
                        counter++;
                    }
                    fileName = `${base}_${counter}${ext}`;
                }
                usedNames.add(fileName);
                zip.file(fileName, item.outputBlob);
            }

            const zipBlob = await zip.generateAsync({ type: 'blob' });
            triggerDownload(zipBlob, 'converted_images.zip');
        } catch (err) {
            alert('ZIP Error: ' + err.message);
        } finally {
            downloadAllBtn.textContent = t('btnDownloadAll');
            updateGlobalButtons();
        }
    });

    modalClose.addEventListener('click', () => previewModal.classList.remove('active'));
    previewModal.addEventListener('click', (e) => {
        if (e.target === previewModal) previewModal.classList.remove('active');
    });

    async function handleNewFiles(files) {
        for (const file of files) {
            const item = {
                id: idCounter++,
                originalFile: file,
                decodedImage: null,
                outputBlob: null,
                outputUrl: null,
                outputName: '',
                width: 0,
                height: 0,
                rotate: 0,
                flipH: false,
                flipV: false,
                status: 'decoding',
                error: null
            };
            items.push(item);
            renderItemCard(item);
            await decodeAndProcess(item);
        }
        updateGlobalButtons();
    }

    async function decodeAndProcess(item) {
        try {
            item.status = 'decoding';
            updateItemCard(item);

            const file = item.originalFile;
            const ext = getExtension(file.name).toLowerCase();

            if (ext === 'heic' || ext === 'heif' || file.type === 'image/heic' || file.type === 'image/heif') {
                if (typeof heic2any === 'undefined') {
                    throw new Error('HEIC library is still loading. Try again in a moment.');
                }
                const convertedBlob = await heic2any({
                    blob: file,
                    toType: 'image/png',
                    quality: 1
                });
                const singleBlob = Array.isArray(convertedBlob) ? convertedBlob[0] : convertedBlob;
                item.decodedImage = await loadImageFromBlob(singleBlob);
            } else if (ext === 'tif' || ext === 'tiff' || file.type === 'image/tiff') {
                if (typeof UTIF === 'undefined') {
                    throw new Error('TIFF library is still loading.');
                }
                const buffer = await file.arrayBuffer();
                const ifds = UTIF.decode(buffer);
                if (!ifds || ifds.length === 0) throw new Error('Failed to read TIFF file');
                UTIF.decodeImage(buffer, ifds[0]);
                const rgba = UTIF.toRGBA8(ifds[0]);
                const tempCanvas = document.createElement('canvas');
                tempCanvas.width = ifds[0].width;
                tempCanvas.height = ifds[0].height;
                const ctx = tempCanvas.getContext('2d');
                const imgData = ctx.createImageData(tempCanvas.width, tempCanvas.height);
                imgData.data.set(rgba);
                ctx.putImageData(imgData, 0, 0);
                item.decodedImage = tempCanvas;
            } else if (ext === 'svg' || file.type === 'image/svg+xml') {
                const svgText = await file.text();
                const svgBlob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
                item.decodedImage = await loadImageFromBlob(svgBlob, true);
            } else {
                item.decodedImage = await loadImageFromBlob(file);
            }

            await processItem(item);
        } catch (err) {
            item.status = 'error';
            item.error = err.message || 'File read error';
            updateItemCard(item);
        }
    }

    function loadImageFromBlob(blob, isSvg = false) {
        return new Promise((resolve, reject) => {
            const url = URL.createObjectURL(blob);
            const img = new Image();
            img.onload = () => {
                URL.revokeObjectURL(url);
                if (isSvg && (!img.width || !img.height)) {
                    img.width = 1024;
                    img.height = 1024;
                }
                resolve(img);
            };
            img.onerror = () => {
                URL.revokeObjectURL(url);
                reject(new Error('Unsupported format or corrupted file'));
            };
            img.src = url;
        });
    }

    async function processItem(item) {
        if (!item.decodedImage) return;

        try {
            item.status = 'processing';
            updateItemCard(item);

            const fmt = outputFormat.value;
            const quality = parseInt(qualityRange.value, 10) / 100;
            const maxW = parseInt(maxWidthInput.value, 10);
            const targetKb = parseInt(targetKbInput.value, 10);
            const fillBg = (fmt === 'image/jpeg' || fmt === 'image/bmp') ? bgColorInput.value : null;

            const isRotated90or270 = (item.rotate === 90 || item.rotate === 270);
            const orientedW = isRotated90or270 ? item.decodedImage.height : item.decodedImage.width;
            const orientedH = isRotated90or270 ? item.decodedImage.width : item.decodedImage.height;

            let targetW = orientedW;
            let targetH = orientedH;

            if (fmt === 'image/x-icon') {
                const icoDim = parseInt(icoSizeSelect.value, 10) || 64;
                targetW = icoDim;
                targetH = icoDim;
            } else if (!isNaN(maxW) && maxW > 0 && orientedW > maxW) {
                targetW = maxW;
                targetH = Math.round((orientedH * maxW) / orientedW);
            }

            const canvas = document.createElement('canvas');
            canvas.width = targetW;
            canvas.height = targetH;
            const ctx = canvas.getContext('2d');

            if (fillBg) {
                ctx.fillStyle = fillBg;
                ctx.fillRect(0, 0, targetW, targetH);
            }

            ctx.save();
            ctx.translate(targetW / 2, targetH / 2);
            ctx.rotate((item.rotate * Math.PI) / 180);
            ctx.scale(item.flipH ? -1 : 1, item.flipV ? -1 : 1);

            const drawW = isRotated90or270 ? targetH : targetW;
            const drawH = isRotated90or270 ? targetW : targetH;
            ctx.drawImage(item.decodedImage, -drawW / 2, -drawH / 2, drawW, drawH);
            ctx.restore();

            let resultBlob = null;

            if (fmt === 'image/x-icon') {
                const pngBlob = await canvasToBlobAsync(canvas, 'image/png', 1);
                resultBlob = await wrapPngAsIco(pngBlob, targetW, targetH);
            } else if (fmt === 'image/bmp') {
                resultBlob = encodeCanvasToBmp(canvas);
            } else if (!isNaN(targetKb) && targetKb > 0 && (fmt === 'image/webp' || fmt === 'image/jpeg' || fmt === 'image/avif')) {
                resultBlob = await compressToTargetSize(canvas, fmt, targetKb * 1024);
            } else {
                resultBlob = await canvasToBlobAsync(canvas, fmt, quality);
            }

            if (!resultBlob) {
                throw new Error(`Browser does not support exporting to ${fmt}`);
            }

            if (item.outputUrl) URL.revokeObjectURL(item.outputUrl);

            item.outputBlob = resultBlob;
            item.outputUrl = URL.createObjectURL(resultBlob);
            item.width = targetW;
            item.height = targetH;
            item.outputName = buildOutputFilename(item.originalFile.name, fmt);
            item.status = 'done';
            updateItemCard(item);
        } catch (err) {
            item.status = 'error';
            item.error = err.message || 'Conversion error';
            updateItemCard(item);
        }
    }

    async function compressToTargetSize(canvas, mimeType, maxBytes) {
        let minQ = 0.05;
        let maxQ = 0.98;
        let bestBlob = await canvasToBlobAsync(canvas, mimeType, minQ);

        if (bestBlob.size > maxBytes) {
            return bestBlob;
        }

        for (let step = 0; step < 7; step++) {
            const midQ = (minQ + maxQ) / 2;
            const blob = await canvasToBlobAsync(canvas, mimeType, midQ);
            if (blob.size <= maxBytes) {
                bestBlob = blob;
                minQ = midQ;
            } else {
                maxQ = midQ;
            }
        }
        return bestBlob;
    }

    function canvasToBlobAsync(canvas, type, quality) {
        return new Promise((resolve) => {
            canvas.toBlob((blob) => resolve(blob), type, quality);
        });
    }

    async function wrapPngAsIco(pngBlob, width, height) {
        const pngBuffer = await pngBlob.arrayBuffer();
        const pngBytes = new Uint8Array(pngBuffer);
        const headerSize = 6 + 16;
        const totalSize = headerSize + pngBytes.length;

        const buffer = new ArrayBuffer(totalSize);
        const view = new DataView(buffer);

        view.setUint16(0, 0, true);
        view.setUint16(2, 1, true);
        view.setUint16(4, 1, true);

        view.setUint8(6, width >= 256 ? 0 : width);
        view.setUint8(7, height >= 256 ? 0 : height);
        view.setUint8(8, 0);
        view.setUint8(9, 0);
        view.setUint16(10, 1, true);
        view.setUint16(12, 32, true);
        view.setUint32(14, pngBytes.length, true);
        view.setUint32(18, headerSize, true);

        new Uint8Array(buffer, headerSize).set(pngBytes);
        return new Blob([buffer], { type: 'image/x-icon' });
    }

    function encodeCanvasToBmp(canvas) {
        const w = canvas.width;
        const h = canvas.height;
        const ctx = canvas.getContext('2d');
        const imgData = ctx.getImageData(0, 0, w, h).data;

        const rowSize = Math.floor((24 * w + 31) / 32) * 4;
        const pixelArraySize = rowSize * h;
        const fileSize = 54 + pixelArraySize;

        const buffer = new ArrayBuffer(fileSize);
        const view = new DataView(buffer);

        view.setUint8(0, 0x42);
        view.setUint8(1, 0x4D);
        view.setUint32(2, fileSize, true);
        view.setUint32(6, 0, true);
        view.setUint32(10, 54, true);

        view.setUint32(14, 40, true);
        view.setInt32(18, w, true);
        view.setInt32(22, h, true);
        view.setUint16(26, 1, true);
        view.setUint16(28, 24, true);
        view.setUint32(30, 0, true);
        view.setUint32(34, pixelArraySize, true);
        view.setInt32(38, 2835, true);
        view.setInt32(42, 2835, true);
        view.setUint32(46, 0, true);
        view.setUint32(50, 0, true);

        const bytes = new Uint8Array(buffer);
        for (let y = 0; y < h; y++) {
            const srcRow = h - 1 - y;
            const dstOffset = 54 + y * rowSize;
            for (let x = 0; x < w; x++) {
                const srcIdx = (srcRow * w + x) * 4;
                const dstIdx = dstOffset + x * 3;
                bytes[dstIdx] = imgData[srcIdx + 2];
                bytes[dstIdx + 1] = imgData[srcIdx + 1];
                bytes[dstIdx + 2] = imgData[srcIdx];
            }
        }

        return new Blob([buffer], { type: 'image/bmp' });
    }

    function renderItemCard(item) {
        const card = document.createElement('div');
        card.className = 'file-card';
        card.id = `card-${item.id}`;
        fileList.appendChild(card);
        updateItemCard(item);
    }

    function getTransformDescription(item) {
        const parts = [];
        if (item.rotate !== 0) parts.push(`${t('rotTag')} ${item.rotate}°`);
        if (item.flipH) parts.push(t('flipHTag'));
        if (item.flipV) parts.push(t('flipVTag'));
        return parts.length > 0 ? `<div class="transform-tag">${parts.join(' • ')}</div>` : '';
    }

    function updateItemCard(item) {
        const card = document.getElementById(`card-${item.id}`);
        if (!card) return;

        const origSizeStr = formatBytes(item.originalFile.size);

        if (item.status === 'decoding' || item.status === 'processing') {
            card.innerHTML = `
                <div class="file-info-left">
                    <div class="file-meta">
                        <div class="file-name">${escapeHtml(item.originalFile.name)}</div>
                        <div class="file-stats">${t('origSize')} ${origSizeStr} <span class="badge badge-status">${t('processing')}</span></div>
                    </div>
                </div>
            `;
            return;
        }

        if (item.status === 'error') {
            card.innerHTML = `
                <div class="file-info-left">
                    <div class="file-meta">
                        <div class="file-name">${escapeHtml(item.originalFile.name)}</div>
                        <div class="file-stats"><span class="badge badge-error">${escapeHtml(item.error)}</span></div>
                    </div>
                </div>
                <div class="file-actions">
                    <button type="button" class="btn btn-danger btn-small" data-remove="${item.id}">${t('btnRemove')}</button>
                </div>
            `;
            bindCardEvents(card, item);
            return;
        }

        const newSizeStr = formatBytes(item.outputBlob.size);
        const diffPercent = Math.round(((item.outputBlob.size - item.originalFile.size) / item.originalFile.size) * 100);
        const badgeClass = diffPercent <= 0 ? 'badge-save' : 'badge-grow';
        const diffText = diffPercent <= 0 ? `${diffPercent}%` : `+${diffPercent}%`;

        card.innerHTML = `
            <div class="file-info-left">
                <img src="${item.outputUrl}" alt="Preview" class="thumb" data-preview="${item.id}">
                <div class="file-meta">
                    <div class="file-name" title="${escapeHtml(item.outputName)}">${escapeHtml(item.outputName)}</div>
                    <div class="file-stats">
                        ${origSizeStr} → <strong>${newSizeStr}</strong>
                        <span class="badge ${badgeClass}">${diffText}</span>
                        • ${item.width}×${item.height} px
                    </div>
                    ${getTransformDescription(item)}
                </div>
            </div>
            <div class="file-actions">
                <button type="button" class="btn btn-secondary btn-icon" data-rot-left="${item.id}">↺</button>
                <button type="button" class="btn btn-secondary btn-icon" data-rot-right="${item.id}">↻</button>
                <button type="button" class="btn btn-secondary btn-icon" data-flip-h="${item.id}">⇄</button>
                <button type="button" class="btn btn-secondary btn-icon" data-flip-v="${item.id}">⇅</button>
                <button type="button" class="btn btn-primary btn-small" data-download="${item.id}">${t('btnDownload')}</button>
                <button type="button" class="btn btn-danger btn-small" data-remove="${item.id}">✕</button>
            </div>
        `;
        bindCardEvents(card, item);
    }

    function bindCardEvents(card, item) {
        const rotLeftBtn = card.querySelector('[data-rot-left]');
        if (rotLeftBtn) {
            rotLeftBtn.addEventListener('click', async () => {
                item.rotate = (item.rotate - 90 + 360) % 360;
                await processItem(item);
            });
        }

        const rotRightBtn = card.querySelector('[data-rot-right]');
        if (rotRightBtn) {
            rotRightBtn.addEventListener('click', async () => {
                item.rotate = (item.rotate + 90) % 360;
                await processItem(item);
            });
        }

        const flipHBtn = card.querySelector('[data-flip-h]');
        if (flipHBtn) {
            flipHBtn.addEventListener('click', async () => {
                item.flipH = !item.flipH;
                await processItem(item);
            });
        }

        const flipVBtn = card.querySelector('[data-flip-v]');
        if (flipVBtn) {
            flipVBtn.addEventListener('click', async () => {
                item.flipV = !item.flipV;
                await processItem(item);
            });
        }

        const dlBtn = card.querySelector('[data-download]');
        if (dlBtn) {
            dlBtn.addEventListener('click', () => {
                triggerDownload(item.outputBlob, item.outputName);
            });
        }

        const remBtn = card.querySelector('[data-remove]');
        if (remBtn) {
            remBtn.addEventListener('click', () => {
                if (item.outputUrl) URL.revokeObjectURL(item.outputUrl);
                items = items.filter(i => i.id !== item.id);
                card.remove();
                updateGlobalButtons();
            });
        }

        const thumb = card.querySelector('[data-preview]');
        if (thumb) {
            thumb.addEventListener('click', () => {
                modalTitle.textContent = item.outputName;
                modalImg.src = item.outputUrl;
                modalInfo.textContent = t('modalInfoTpl')
                    .replace('{w}', item.width)
                    .replace('{h}', item.height)
                    .replace('{size}', formatBytes(item.outputBlob.size));
                previewModal.classList.add('active');
            });
        }
    }

    function updateGlobalButtons() {
        const hasItems = items.length > 0;
        const hasReady = items.some(i => i.status === 'done');
        clearAllBtn.disabled = !hasItems;
        downloadAllBtn.disabled = !hasReady;
    }

    function triggerDownload(blob, filename) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    function buildOutputFilename(origName, mimeType) {
        const extMap = {
            'image/webp': 'webp',
            'image/jpeg': 'jpg',
            'image/png': 'png',
            'image/avif': 'avif',
            'image/x-icon': 'ico',
            'image/bmp': 'bmp'
        };
        const newExt = extMap[mimeType] || 'webp';
        const dotIdx = origName.lastIndexOf('.');
        const baseName = dotIdx !== -1 ? origName.slice(0, dotIdx) : origName;
        return `${baseName}.${newExt}`;
    }

    function getExtension(filename) {
        const idx = filename.lastIndexOf('.');
        return idx !== -1 ? filename.slice(idx + 1) : '';
    }

    function formatBytes(bytes) {
        const sizes = t('sizes');
        if (bytes === 0) return `0 ${sizes[0]}`;
        const k = 1024;
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
    }

    function escapeHtml(str) {
        return str.replace(/[&<>"']/g, (m) => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[m]));
    }
});