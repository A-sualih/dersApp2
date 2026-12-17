import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import NativePdf from '@/src/components/NativePdf';
import { NotesManagerModal } from '@/src/components/NotesManagerModal';
import { SyncedAudioBar } from '@/src/components/SyncedAudioBar';
import { getPdfUri } from '@/src/constants/bundledAssets';
import {
    getLessonPdfMapping,
    getSyncedPageForPosition,
} from '@/src/constants/lessonPdfMapping';
import { useAudio } from '@/src/context/AudioContext';
import { useAppStore } from '@/src/store/appStore';
import { openPdfExternally } from '@/src/utils/pdfHelper';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TouchableOpacity,
    useWindowDimensions,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type MobileViewMode = 'split' | 'pdf' | 'audio';

export default function PdfViewer() {
    const {
        url,
        remoteUrl,
        name,
        targetPage: targetPageParam,
        lessonId: lessonIdParam,
    } = useLocalSearchParams<{
        url?: string;
        remoteUrl?: string;
        name?: string;
        targetPage?: string;
        lessonId?: string;
    }>();
    const router = useRouter();
    const { width } = useWindowDimensions();
    const isWideScreen = width >= 768;

    const { currentFileId, currentUri, player } = useAudio();
    const getLessonPdfPage = useAppStore((s) => s.getLessonPdfPage);
    const saveLessonPdfPage = useAppStore((s) => s.saveLessonPdfPage);

    // If opened with a lessonId, follow currentFileId when user skips tracks
    const [activeLessonId, setActiveLessonId] = useState<string | null>(
        lessonIdParam || currentFileId || null
    );

    useEffect(() => {
        if (currentFileId && (lessonIdParam || !url)) {
            setActiveLessonId(currentFileId);
        }
    }, [currentFileId, lessonIdParam, url]);

    const mapping = useMemo(
        () => getLessonPdfMapping(activeLessonId),
        [activeLessonId]
    );

    const displayPdfName = mapping?.pdfName || name || 'አል-ቁርአን አል-ከሪም (ሙስሐፍ).pdf';
    const pdfKeyToResolve = mapping?.pdfKey || remoteUrl || 'jahiliyyah';
    const persistenceKey = `pdf_res_page_${displayPdfName}`;

    // Determine initial page from param -> synced mapping -> saved lesson page -> 1
    const computeInitialPage = useCallback((): number => {
        if (targetPageParam) {
            const parsed = parseInt(targetPageParam, 10);
            if (!isNaN(parsed) && parsed >= 1) return parsed;
        }
        const initialPosMs = player ? Math.round((player.currentTime || 0) * 1000) : 0;
        const synced = getSyncedPageForPosition(mapping, initialPosMs);
        if (synced !== null) return synced;

        if (activeLessonId) {
            const savedLessonPage = getLessonPdfPage(activeLessonId);
            if (savedLessonPage) return savedLessonPage;
        }
        return 1;
    }, [targetPageParam, mapping, activeLessonId, getLessonPdfPage, player]);

    const [targetPage, setTargetPage] = useState<number>(computeInitialPage);
    const [currentPage, setCurrentPage] = useState<number>(targetPage);
    const [totalPages, setTotalPages] = useState<number>(0);
    const [autoSync, setAutoSync] = useState<boolean>(true);
    const [mobileViewMode, setMobileViewMode] = useState<MobileViewMode>('split');
    const [pdfViewMode, setPdfViewMode] = useState<'mushaf' | 'scroll'>('mushaf');
    const [audioPositionMs, setAudioPositionMs] = useState<number>(0);

    const [notesModalVisible, setNotesModalVisible] = useState(false);
    const [effectiveUrl, setEffectiveUrl] = useState<string>(url || '');
    const [isResolving, setIsResolving] = useState<boolean>(!url);
    const [pdfLoadError, setPdfLoadError] = useState<string | null>(null);
    const [zoom, setZoom] = useState(1.0);

    const colorScheme = useColorScheme() ?? 'light';
    const theme = Colors[colorScheme];
    const isDark = colorScheme === 'dark';

    const prevLessonIdRef = useRef<string | null>(activeLessonId);

    // Resolve PDF URI whenever url param or mapped pdfKey changes
    useEffect(() => {
        let isMounted = true;
        const resolvePdfPath = async () => {
            // If a direct url was passed and we haven't switched to a different PDF key
            if (url && url.trim() !== '' && (!mapping || mapping.pdfKey === remoteUrl)) {
                setEffectiveUrl(url);
                setPdfLoadError(null);
                setIsResolving(false);
                return;
            }

            try {
                setIsResolving(true);
                setPdfLoadError(null);
                const bundledUri = await getPdfUri(pdfKeyToResolve);
                if (isMounted) {
                    if (bundledUri) {
                        setEffectiveUrl(bundledUri);
                    } else {
                        setPdfLoadError('የኪታቡ ፋይል አልተገኘም (PDF file unavailable).');
                    }
                }
            } catch (e: any) {
                console.error('Failed to resolve bundled PDF URI:', e);
                if (isMounted) {
                    setPdfLoadError(e?.message || 'PDF could not be loaded.');
                }
            } finally {
                if (isMounted) setIsResolving(false);
            }
        };

        resolvePdfPath();
        return () => {
            isMounted = false;
        };
    }, [url, pdfKeyToResolve, remoteUrl, mapping]);

    // When switching lessons (e.g. next/prev track), jump to the new lesson's start/saved page
    useEffect(() => {
        if (prevLessonIdRef.current !== activeLessonId) {
            prevLessonIdRef.current = activeLessonId;
            setAutoSync(true);
            const nextPage = computeInitialPage();
            setTargetPage(nextPage);
            setCurrentPage(nextPage);
        }
    }, [activeLessonId, computeInitialPage]);

    // Load AsyncStorage fallback page only when opened as a standalone PDF without lesson mapping
    useEffect(() => {
        if (targetPageParam || activeLessonId) return;

        let isMounted = true;
        const loadPage = async () => {
            try {
                const saved = await AsyncStorage.getItem(persistenceKey);
                if (isMounted && saved) {
                    const parsed = parseInt(saved, 10);
                    if (!isNaN(parsed) && parsed >= 1) {
                        setTargetPage(parsed);
                        setCurrentPage(parsed);
                    }
                }
            } catch (e) { }
        };
        loadPage();
        return () => {
            isMounted = false;
        };
    }, [persistenceKey, targetPageParam, activeLessonId]);

    const syncedPage = useMemo(
        () => getSyncedPageForPosition(mapping, audioPositionMs),
        [mapping, audioPositionMs]
    );

    // Follow audio timestamps automatically when autoSync is active
    useEffect(() => {
        if (!autoSync || syncedPage === null) return;
        if (syncedPage !== targetPage) {
            setTargetPage(syncedPage);
            setCurrentPage(syncedPage);
            if (activeLessonId) {
                saveLessonPdfPage(activeLessonId, syncedPage);
            }
        }
    }, [autoSync, syncedPage, targetPage, activeLessonId, saveLessonPdfPage]);

    const handleZoom = (type: 'in' | 'out') => {
        setZoom((prev) => {
            if (type === 'in') return Math.min(prev + 0.25, 3.0);
            return Math.max(prev - 0.25, 0.75);
        });
    };

    // Manual scroll/swipe in PDF: never interrupt audio, save page, pause autoSync if markers exist
    const handlePageUpdate = useCallback(
        (page: number) => {
            setCurrentPage(page);
            AsyncStorage.setItem(persistenceKey, page.toString());
            if (activeLessonId) {
                saveLessonPdfPage(activeLessonId, page);
            }
            if (mapping?.pageMarkers?.length && syncedPage !== null && page !== syncedPage) {
                setAutoSync(false);
            }
        },
        [persistenceKey, activeLessonId, saveLessonPdfPage, mapping, syncedPage]
    );

    const handleToggleAutoSync = useCallback(() => {
        if (syncedPage === null) return;
        setAutoSync(true);
        setTargetPage(syncedPage);
        setCurrentPage(syncedPage);
    }, [syncedPage]);

    const handleOpenExternal = async () => {
        const uriToOpen = effectiveUrl || url || '';
        if (uriToOpen) {
            await openPdfExternally(uriToOpen);
        }
    };

    const hasActiveAudio = Boolean(currentUri && player);
    const showPdfPane = isWideScreen || mobileViewMode !== 'audio';
    const showAudioInMobile = !isWideScreen && hasActiveAudio && mobileViewMode !== 'pdf';

    return (
        <SafeAreaView
            style={[styles.container, { backgroundColor: theme.background }]}
            edges={['top', 'left', 'right', 'bottom']}
        >
            {/* Header */}
            <View
                style={[
                    styles.header,
                    { backgroundColor: theme.background, borderBottomColor: theme.border },
                ]}
            >
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={24} color={theme.text} />
                </TouchableOpacity>

                {/* Page & Sync Info */}
                <View style={styles.headerCenter}>
                    <View style={[styles.zoomControls, { backgroundColor: theme.border + '50' }]}>
                        <TouchableOpacity onPress={() => handleZoom('out')} style={styles.zoomBtn}>
                            <Ionicons name="remove" size={18} color={theme.text} />
                        </TouchableOpacity>
                        <Text style={[styles.zoomText, { color: theme.text }]}>
                            {Math.round(zoom * 100)}%
                        </Text>
                        <TouchableOpacity onPress={() => handleZoom('in')} style={styles.zoomBtn}>
                            <Ionicons name="add" size={18} color={theme.text} />
                        </TouchableOpacity>
                    </View>

                    <Text style={[styles.pageIndicator, { color: theme.text }]}>
                        ገጽ {currentPage}
                        {totalPages > 0 ? ` / ${totalPages}` : ''}
                    </Text>

                    <TouchableOpacity
                        onPress={() =>
                            setPdfViewMode((prev) => (prev === 'mushaf' ? 'scroll' : 'mushaf'))
                        }
                        style={[styles.modeToggleBtn, { backgroundColor: '#1a6b3c18', height: 28, paddingHorizontal: 8 }]}
                        activeOpacity={0.75}
                    >
                        <Ionicons
                            name={pdfViewMode === 'mushaf' ? 'book' : 'swap-vertical'}
                            size={14}
                            color="#1a6b3c"
                        />
                        <Text style={[styles.modeToggleText, { fontSize: 11 }]}>
                            {pdfViewMode === 'mushaf' ? 'Mushaf' : 'Scroll'}
                        </Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.headerRight}>
                    {!isWideScreen && hasActiveAudio && (
                        <TouchableOpacity
                            onPress={() =>
                                setMobileViewMode((prev) =>
                                    prev === 'split' ? 'audio' : prev === 'audio' ? 'pdf' : 'split'
                                )
                            }
                            style={[styles.modeToggleBtn, { backgroundColor: '#1a6b3c20' }]}
                            activeOpacity={0.75}
                        >
                            <Ionicons
                                name={
                                    mobileViewMode === 'split'
                                        ? 'headset-outline'
                                        : mobileViewMode === 'audio'
                                          ? 'book-outline'
                                          : 'albums-outline'
                                }
                                size={16}
                                color="#1a6b3c"
                            />
                            <Text style={styles.modeToggleText}>
                                {mobileViewMode === 'split'
                                    ? 'Audio'
                                    : mobileViewMode === 'audio'
                                      ? 'PDF'
                                      : 'Split'}
                            </Text>
                        </TouchableOpacity>
                    )}

                    <TouchableOpacity
                        onPress={handleOpenExternal}
                        style={[styles.headerBtn, { backgroundColor: '#1a6b3c20' }]}
                        activeOpacity={0.7}
                        accessibilityLabel="በስልክዎ PDF መተግበሪያ ይክፈቱ"
                    >
                        <Ionicons name="open-outline" size={19} color="#1a6b3c" />
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => setNotesModalVisible(true)}
                        style={[styles.headerBtn, { backgroundColor: theme.tint + '15' }]}
                        activeOpacity={0.7}
                    >
                        <Ionicons name="document-text" size={19} color={theme.tint} />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Unconfigured start-page notice (transparent, never guesses) */}
            {activeLessonId && mapping && mapping.startPage === undefined && (
                <View
                    style={[
                        styles.noticeBanner,
                        { backgroundColor: isDark ? '#1e293b' : '#ecfdf5' },
                    ]}
                >
                    <Ionicons name="information-circle-outline" size={15} color="#1a6b3c" />
                    <Text
                        style={[
                            styles.noticeText,
                            { color: isDark ? '#cbd5e1' : '#14532d' },
                        ]}
                        numberOfLines={1}
                    >
                        {displayPdfName.replace(/\.pdf$/i, '')} • መነሻ ገጽ አልተዘጋጀም (ገጽ {currentPage})
                    </Text>
                </View>
            )}

            <NotesManagerModal
                visible={notesModalVisible}
                onClose={() => setNotesModalVisible(false)}
                currentFileMetadata={{
                    fileId: displayPdfName || (effectiveUrl as string),
                    fileName: displayPdfName,
                    pageNumber: currentPage,
                }}
            />

            {/* Main Split / Responsive Body */}
            <View style={[styles.body, isWideScreen && styles.bodyWide]}>
                {showPdfPane && (
                    <View
                        style={[
                            styles.pdfContainer,
                            { backgroundColor: isDark ? '#151718' : '#F8FAFC' },
                        ]}
                    >
                        {isResolving ? (
                            <View
                                style={[
                                    styles.loadingContainer,
                                    { backgroundColor: isDark ? '#151718' : '#FFFFFF' },
                                ]}
                            >
                                <ActivityIndicator size="large" color="#1a6b3c" />
                                <Text
                                    style={[
                                        styles.loadingText,
                                        { color: isDark ? '#FFFFFF' : '#000000' },
                                    ]}
                                >
                                    ኪታቡ እየተዘጋጀ ነው...
                                </Text>
                                <Text
                                    style={[
                                        styles.loadingSubtext,
                                        { color: isDark ? '#AAAAAA' : '#666666' },
                                    ]}
                                >
                                    እባክዎ ትንሽ ይጠብቁ...
                                </Text>
                            </View>
                        ) : pdfLoadError ? (
                            <View
                                style={[
                                    styles.loadingContainer,
                                    { backgroundColor: isDark ? '#151718' : '#FFFFFF' },
                                ]}
                            >
                                <Ionicons name="alert-circle-outline" size={48} color="#dc2626" />
                                <Text
                                    style={[
                                        styles.loadingText,
                                        { color: isDark ? '#FFFFFF' : '#000000' },
                                    ]}
                                >
                                    PDF መክፈት አልተቻለም
                                </Text>
                                <Text
                                    style={[
                                        styles.loadingSubtext,
                                        { color: isDark ? '#AAAAAA' : '#666666' },
                                    ]}
                                >
                                    {pdfLoadError}
                                </Text>
                            </View>
                        ) : (
                            <NativePdf
                                url={effectiveUrl}
                                remoteUrl={remoteUrl as string}
                                targetPage={targetPage}
                                zoom={zoom}
                                viewMode={pdfViewMode}
                                onPageChanged={handlePageUpdate}
                                onLoadComplete={(pages) => setTotalPages(pages)}
                            />
                        )}
                    </View>
                )}

                {/* Wide screen sidebar audio player */}
                {isWideScreen && hasActiveAudio && (
                    <SyncedAudioBar
                        mode="sidebar"
                        isDark={isDark}
                        syncedPage={syncedPage}
                        currentPage={currentPage}
                        autoSync={autoSync}
                        onToggleAutoSync={handleToggleAutoSync}
                        onPositionMsChange={setAudioPositionMs}
                    />
                )}

                {/* Mobile compact or expanded audio player */}
                {showAudioInMobile && (
                    <SyncedAudioBar
                        mode={mobileViewMode === 'audio' ? 'expanded' : 'compact'}
                        isDark={isDark}
                        syncedPage={syncedPage}
                        currentPage={currentPage}
                        autoSync={autoSync}
                        onToggleAutoSync={handleToggleAutoSync}
                        onSwitchToPdf={() => setMobileViewMode('split')}
                        onPositionMsChange={setAudioPositionMs}
                    />
                )}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 10,
        paddingVertical: 8,
        borderBottomWidth: 1,
    },
    backButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerCenter: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    zoomControls: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 16,
    },
    zoomBtn: {
        padding: 3,
    },
    zoomText: {
        fontSize: 12,
        fontWeight: '700',
        minWidth: 40,
        textAlign: 'center',
    },
    pageIndicator: {
        fontSize: 12,
        fontWeight: '700',
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    modeToggleBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 10,
        height: 36,
        borderRadius: 18,
    },
    modeToggleText: {
        color: '#1a6b3c',
        fontSize: 12,
        fontWeight: '700',
    },
    headerBtn: {
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
    },
    noticeBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 12,
        paddingVertical: 6,
    },
    noticeText: {
        fontSize: 12,
        fontWeight: '600',
        flex: 1,
    },
    body: {
        flex: 1,
        flexDirection: 'column',
    },
    bodyWide: {
        flexDirection: 'row',
    },
    pdfContainer: {
        flex: 1,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 24,
    },
    loadingText: {
        fontSize: 18,
        fontWeight: '600',
        marginTop: 16,
    },
    loadingSubtext: {
        fontSize: 14,
        marginTop: 8,
        textAlign: 'center',
    },
});
