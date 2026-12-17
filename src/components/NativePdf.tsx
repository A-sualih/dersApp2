import React, { useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { WebView } from 'react-native-webview';
import { Ionicons } from '@expo/vector-icons';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { openPdfExternally } from '@/src/utils/pdfHelper';

interface NativePdfProps {
    url: string;
    remoteUrl?: string;
    targetPage?: number;
    zoom?: number;
    viewMode?: 'scroll' | 'mushaf';
    onPageChanged?: (page: number) => void;
    onLoadComplete?: (totalPages: number) => void;
    onError?: (message: string) => void;
}

const NativePdf: React.FC<NativePdfProps> = ({
    url,
    remoteUrl,
    targetPage = 1,
    zoom = 1.0,
    viewMode = 'mushaf',
    onPageChanged,
    onLoadComplete,
    onError,
}) => {
    const webViewRef = useRef<WebView>(null);
    const colorScheme = useColorScheme() ?? 'light';
    const [hasError, setHasError] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const isLoadedRef = useRef(false);
    const initialPageRef = useRef(Math.max(1, targetPage));
    const lastProgrammaticPageRef = useRef(Math.max(1, targetPage));

    /**
     * Google Drive download links for large files return an HTML virus-scan
     * confirmation page instead of the raw PDF. Convert to the direct export
     * URL with confirm=t to bypass that, or fall back to the preview embed.
     */
    const sanitizeDriveUrl = (rawUrl: string): string => {
        if (!rawUrl) return '';
        if (rawUrl.startsWith('file://') || rawUrl.startsWith('content://')) return rawUrl;

        const ucMatch = rawUrl.match(/drive\.google\.com\/uc\?.*id=([^&]+)/);
        if (ucMatch) {
            const fileId = ucMatch[1];
            return `https://drive.google.com/uc?id=${fileId}&export=download&confirm=t`;
        }

        return rawUrl;
    };

    const effectiveUrl = sanitizeDriveUrl(url);
    const effectiveRemoteUrl = remoteUrl ? sanitizeDriveUrl(remoteUrl) : '';

    // Reset load state when PDF source changes
    useEffect(() => {
        isLoadedRef.current = false;
        initialPageRef.current = Math.max(1, targetPage);
        lastProgrammaticPageRef.current = Math.max(1, targetPage);
        setHasError(false);
        setErrorMessage('');
    }, [effectiveUrl, effectiveRemoteUrl]);

    // Apply zoom when it changes
    useEffect(() => {
        if (webViewRef.current && !hasError && isLoadedRef.current) {
            webViewRef.current.injectJavaScript(`
                if (typeof applyZoom !== "undefined") {
                    applyZoom(${zoom});
                }
                true;
            `);
        }
    }, [zoom, hasError]);

    // Navigate to targetPage programmatically without reloading the WebView
    useEffect(() => {
        const safePage = Math.max(1, targetPage);
        if (
            webViewRef.current &&
            !hasError &&
            isLoadedRef.current &&
            safePage !== lastProgrammaticPageRef.current
        ) {
            lastProgrammaticPageRef.current = safePage;
            webViewRef.current.injectJavaScript(`
                if (typeof window.goToPage === "function") {
                    window.goToPage(${safePage}, true);
                }
                true;
            `);
        }
    }, [targetPage, hasError]);

    const handleOpenExternal = async () => {
        await openPdfExternally(effectiveUrl || effectiveRemoteUrl);
    };

    const handleMessage = (event: any) => {
        try {
            const data = JSON.parse(event.nativeEvent.data);
            if (data.type === 'loaded') {
                isLoadedRef.current = true;
                if (typeof data.numPages === 'number' && onLoadComplete) {
                    onLoadComplete(data.numPages);
                }
                // If targetPage changed while PDF was still loading, jump to it now
                const latestTarget = Math.max(1, targetPage);
                if (latestTarget !== initialPageRef.current && webViewRef.current) {
                    lastProgrammaticPageRef.current = latestTarget;
                    webViewRef.current.injectJavaScript(`
                        if (typeof window.goToPage === "function") {
                            window.goToPage(${latestTarget}, false);
                        }
                        true;
                    `);
                }
            } else if (data.type === 'page' && onPageChanged) {
                lastProgrammaticPageRef.current = data.page;
                onPageChanged(data.page);
            } else if (data.type === 'error' || data.type === 'pdfjs_missing') {
                console.warn('PDF WebView reported error:', data);
                const msg = data.message || 'PDF library could not load offline.';
                setHasError(true);
                setErrorMessage(msg);
                onError?.(msg);
            }
        } catch (e) { }
    };

    const isMushaf = viewMode === 'mushaf';

    const htmlContent = useMemo(() => `
        <!DOCTYPE html>
        <html>
        <head>
            <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes">
            <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/pdf.min.js"></script>
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                html, body {
                    background: ${colorScheme === 'dark' ? '#151718' : isMushaf ? '#fdf8ec' : '#525659'};
                    font-family: -apple-system, system-ui, sans-serif;
                    ${isMushaf ? 'width: 100%; height: 100%; overflow: hidden;' : 'overflow-x: hidden;'}
                }
                #viewer {
                    ${isMushaf ? `
                        display: flex;
                        flex-direction: row;
                        direction: rtl;
                        width: 100vw;
                        height: 100vh;
                        overflow-x: auto;
                        overflow-y: hidden;
                        scroll-snap-type: x mandatory;
                        -webkit-overflow-scrolling: touch;
                        scrollbar-width: none;
                    ` : `
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                        padding-bottom: 50px;
                    `}
                }
                #viewer::-webkit-scrollbar { display: none; }
                .page-container {
                    ${isMushaf ? `
                        flex: 0 0 100vw;
                        width: 100vw;
                        height: 100vh;
                        scroll-snap-align: start;
                        scroll-snap-stop: always;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        position: relative;
                        background: ${colorScheme === 'dark' ? '#1a1a1b' : '#fdf8ec'};
                        overflow: hidden;
                    ` : `
                        margin-bottom: 20px;
                        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
                        background: ${colorScheme === 'dark' ? '#1a1a1b' : 'white'};
                        width: 100vw;
                        display: flex;
                        justify-content: center;
                        position: relative;
                    `}
                }
                canvas {
                    ${isMushaf ? `
                        max-width: 100%;
                        max-height: 100%;
                        width: auto !important;
                        height: auto !important;
                        display: block;
                        box-shadow: 0 2px 14px rgba(0,0,0,0.12);
                    ` : `
                        max-width: 100%;
                        height: auto !important;
                        display: block;
                    `}
                }
                #loading {
                    color: ${colorScheme === 'dark' ? '#e2e8f0' : isMushaf ? '#1a6b3c' : 'white'};
                    text-align: center;
                    padding: 40px 20px;
                    font-size: 16px;
                    font-weight: 600;
                }
                .page-label {
                    position: absolute;
                    bottom: ${isMushaf ? '10px' : 'auto'};
                    top: ${isMushaf ? 'auto' : '10px'};
                    left: 12px;
                    background: rgba(26, 107, 60, 0.78);
                    color: white;
                    padding: 3px 9px;
                    border-radius: 10px;
                    font-size: 11px;
                    font-weight: 700;
                    z-index: 10;
                    pointer-events: none;
                }
            </style>
        </head>
        <body>
            <div id="loading">Loading Mushaf...</div>
            <div id="viewer"></div>
            <script>
                const pdfUrl = "${effectiveUrl}";
                const fallbackUrl = "${effectiveRemoteUrl}";
                const initialTargetPage = ${initialPageRef.current};
                const isDark = ${colorScheme === 'dark'};
                const isMushaf = ${isMushaf};
                
                let pdfDoc = null;
                let baseScale = 1.0;
                let pageTotalHeight = 0;
                let renderedPages = new Set();
                let observer = null;
                let lastSentPage = initialTargetPage;
                let programmaticScrollUntil = 0;

                async function loadPdf() {
                    if (typeof pdfjsLib === 'undefined') {
                        if (window.ReactNativeWebView) {
                            window.ReactNativeWebView.postMessage(JSON.stringify({ 
                                type: 'pdfjs_missing', 
                                message: 'PDF.js library offline' 
                            }));
                        }
                        return;
                    }

                    pdfjsLib.GlobalWorkerOptions.workerSrc = '';

                    const urlToTry = pdfUrl || fallbackUrl;
                    if (!urlToTry) {
                        if (window.ReactNativeWebView) {
                            window.ReactNativeWebView.postMessage(JSON.stringify({ 
                                type: 'error', 
                                message: 'No PDF URL available' 
                            }));
                        }
                        return;
                    }

                    try {
                        const loadingTask = pdfjsLib.getDocument({
                            url: urlToTry,
                            disableRange: true,
                            disableAutoFetch: true,
                            isEvalSupported: false
                        });
                        
                        pdfDoc = await loadingTask.promise;
                        const loadingEl = document.getElementById('loading');
                        if (loadingEl) loadingEl.style.display = 'none';
                        await setupViewer();
                    } catch (e) {
                        if (fallbackUrl && fallbackUrl !== urlToTry) {
                            try {
                                const fallbackTask = pdfjsLib.getDocument({
                                    url: fallbackUrl,
                                    disableRange: true,
                                    disableAutoFetch: true
                                });
                                pdfDoc = await fallbackTask.promise;
                                const loadingEl = document.getElementById('loading');
                                if (loadingEl) loadingEl.style.display = 'none';
                                await setupViewer();
                                return;
                            } catch (fallbackError) {}
                        }

                        if (window.ReactNativeWebView) {
                            window.ReactNativeWebView.postMessage(JSON.stringify({ 
                                type: 'error', 
                                message: e.message || 'Error parsing PDF' 
                            }));
                        }
                    }
                }

                async function setupViewer() {
                    const viewer = document.getElementById('viewer');
                    if (!viewer || !pdfDoc) return;
                    viewer.innerHTML = '';
                    renderedPages = new Set();

                    const firstPage = await pdfDoc.getPage(1);
                    const unscaledViewport = firstPage.getViewport({ scale: 1.0 });
                    const dpr = Math.min(window.devicePixelRatio || 1, 2);

                    if (isMushaf) {
                        const fitW = window.innerWidth / unscaledViewport.width;
                        const fitH = window.innerHeight / unscaledViewport.height;
                        baseScale = Math.min(fitW, fitH) * dpr;
                    } else {
                        baseScale = (window.innerWidth / unscaledViewport.width) * dpr;
                    }
                    
                    const pageHeight = unscaledViewport.height * (window.innerWidth / unscaledViewport.width);
                    pageTotalHeight = pageHeight + 20;

                    for (let i = 1; i <= pdfDoc.numPages; i++) {
                        const container = document.createElement('div');
                        container.className = 'page-container';
                        if (!isMushaf) {
                            container.style.height = pageHeight + 'px';
                        }
                        container.id = 'page-' + i;
                        
                        const label = document.createElement('div');
                        label.className = 'page-label';
                        label.innerText = 'صفحة ' + i;
                        container.appendChild(label);
                        
                        viewer.appendChild(container);
                    }

                    observer = new IntersectionObserver((entries) => {
                        entries.forEach(entry => {
                            if (entry.isIntersecting) {
                                const pageNum = parseInt(entry.target.id.split('-')[1], 10);
                                renderPage(pageNum);
                            }
                        });
                    }, {
                        root: isMushaf ? viewer : null,
                        rootMargin: isMushaf ? '0px 100% 0px 100%' : '600px 0px'
                    });

                    document.querySelectorAll('.page-container').forEach(el => observer.observe(el));

                    const clampedInitial = Math.min(Math.max(initialTargetPage, 1), pdfDoc.numPages);
                    programmaticScrollUntil = Date.now() + 500;
                    lastSentPage = clampedInitial;

                    if (isMushaf) {
                        const targetEl = document.getElementById('page-' + clampedInitial);
                        if (targetEl) {
                            targetEl.scrollIntoView({ behavior: 'auto', inline: 'start', block: 'nearest' });
                        }
                        let scrollTimeout = null;
                        viewer.addEventListener('scroll', () => {
                            if (Date.now() < programmaticScrollUntil) return;
                            if (scrollTimeout) clearTimeout(scrollTimeout);
                            scrollTimeout = setTimeout(() => {
                                const centerEl = document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2);
                                const pageEl = centerEl ? centerEl.closest('.page-container') : null;
                                if (pageEl && pageEl.id) {
                                    const p = parseInt(pageEl.id.split('-')[1], 10);
                                    if (!isNaN(p) && p !== lastSentPage) {
                                        lastSentPage = p;
                                        if (window.ReactNativeWebView) {
                                            window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'page', page: p }));
                                        }
                                    }
                                }
                            }, 80);
                        }, { passive: true });
                    } else {
                        const targetY = (clampedInitial - 1) * pageTotalHeight;
                        window.scrollTo(0, targetY);
                        window.addEventListener('scroll', () => {
                            if (Date.now() < programmaticScrollUntil) return;
                            const pageIndex = Math.floor((window.scrollY + window.innerHeight/3) / pageTotalHeight) + 1;
                            const bounded = Math.min(Math.max(pageIndex, 1), pdfDoc.numPages);
                            if (bounded !== lastSentPage) {
                                lastSentPage = bounded;
                                if (window.ReactNativeWebView) {
                                    window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'page', page: bounded }));
                                }
                            }
                        }, { passive: true });
                    }
                    
                    renderPage(clampedInitial);
                    if (clampedInitial + 1 <= pdfDoc.numPages) renderPage(clampedInitial + 1);
                    if (clampedInitial - 1 >= 1) renderPage(clampedInitial - 1);

                    if (window.ReactNativeWebView) {
                        window.ReactNativeWebView.postMessage(JSON.stringify({
                            type: 'loaded',
                            numPages: pdfDoc.numPages,
                            currentPage: clampedInitial
                        }));
                    }
                }

                window.goToPage = function(pageNum, smooth) {
                    if (!pdfDoc) return;
                    const clamped = Math.min(Math.max(parseInt(pageNum, 10) || 1, 1), pdfDoc.numPages);
                    programmaticScrollUntil = Date.now() + 600;
                    lastSentPage = clamped;
                    if (isMushaf) {
                        const targetEl = document.getElementById('page-' + clamped);
                        if (targetEl) {
                            targetEl.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', inline: 'start', block: 'nearest' });
                        }
                    } else if (pageTotalHeight) {
                        const targetY = (clamped - 1) * pageTotalHeight;
                        window.scrollTo({
                            top: targetY,
                            behavior: smooth ? 'smooth' : 'auto'
                        });
                    }
                    renderPage(clamped);
                    if (clamped + 1 <= pdfDoc.numPages) renderPage(clamped + 1);
                    if (clamped - 1 >= 1) renderPage(clamped - 1);
                };

                async function renderPage(pageNum) {
                    if (renderedPages.has(pageNum) || !pdfDoc) return;
                    renderedPages.add(pageNum);
                    
                    try {
                        const page = await pdfDoc.getPage(pageNum);
                        const viewport = page.getViewport({ scale: baseScale });
                        const canvas = document.createElement('canvas');
                        canvas.height = viewport.height;
                        canvas.width = viewport.width;
                        
                        const container = document.getElementById('page-' + pageNum);
                        if (container) {
                            container.appendChild(canvas);
                            await page.render({ 
                                canvasContext: canvas.getContext('2d', { alpha: false }), 
                                viewport 
                            }).promise;
                        }
                    } catch (e) {
                        console.error('Render error for page ' + pageNum, e);
                    }
                }

                window.applyZoom = function(zoomLevel) {
                    const viewer = document.getElementById('viewer');
                    if (viewer) {
                        viewer.style.transform = 'scale(' + zoomLevel + ')';
                        viewer.style.transformOrigin = isMushaf ? 'center center' : 'top center';
                    }
                    if (!isMushaf) {
                        document.body.style.width = (100 * zoomLevel) + 'vw';
                    }
                };

                setTimeout(loadPdf, 150);
            </script>
        </body>
        </html>
    `, [effectiveUrl, effectiveRemoteUrl, colorScheme, isMushaf]);

    if (hasError) {
        return (
            <View style={[styles.errorContainer, { backgroundColor: colorScheme === 'dark' ? '#151718' : '#f8fafc' }]}>
                <Ionicons name="document-text-outline" size={64} color="#1a6b3c" />
                <Text style={[styles.errorTitle, { color: colorScheme === 'dark' ? '#fff' : '#111' }]}>
                    ኪታቡን በስልክዎ መተግበሪያ ይክፈቱ
                </Text>
                <Text style={styles.errorSubtext}>
                    ኪታቡ (PDF) በስልክዎ ባለው ማንኛውም PDF መመልከቻ (Google PDF Viewer፣ Adobe ወዘተ) በቀላሉና በጥራት ይከፈታል።
                </Text>
                <TouchableOpacity
                    style={styles.openExternalBtn}
                    onPress={handleOpenExternal}
                    activeOpacity={0.8}
                >
                    <Ionicons name="open-outline" size={20} color="#fff" style={{ marginRight: 8 }} />
                    <Text style={styles.openExternalText}>ኪታቡን ክፈት (Open PDF)</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.retryBtn}
                    onPress={() => setHasError(false)}
                    activeOpacity={0.7}
                >
                    <Ionicons name="refresh-outline" size={16} color="#1a6b3c" style={{ marginRight: 4 }} />
                    <Text style={styles.retryText}>እንደገና ሞክር (Retry)</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <WebView
                ref={webViewRef}
                source={{ html: htmlContent, baseUrl: 'file:///' }}
                style={styles.webview}
                onMessage={handleMessage}
                originWhitelist={['*']}
                allowFileAccess={true}
                allowFileAccessFromFileURLs={true}
                allowUniversalAccessFromFileURLs={true}
                javaScriptEnabled={true}
                domStorageEnabled={true}
                scalesPageToFit={false}
                androidLayerType="hardware"
                mixedContentMode="always"
                mediaPlaybackRequiresUserAction={true}
                automaticallyAdjustContentInsets={false}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    webview: {
        flex: 1,
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 24,
    },
    errorTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 16,
        textAlign: 'center',
    },
    errorSubtext: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
        marginTop: 8,
        lineHeight: 22,
        maxWidth: 320,
    },
    openExternalBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1a6b3c',
        paddingHorizontal: 24,
        paddingVertical: 14,
        borderRadius: 12,
        marginTop: 24,
        shadowColor: '#1a6b3c',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    openExternalText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    retryBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 16,
        padding: 8,
    },
    retryText: {
        color: '#1a6b3c',
        fontSize: 14,
        fontWeight: '500',
    },
});

export default NativePdf;
