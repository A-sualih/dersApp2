import { getAudioUriSync } from '@/src/constants/bundledAssets';
import { useAudio } from '@/src/context/AudioContext';
import { getAudioDuration } from '@/src/utils/audioDurations';
import { Ionicons } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';
import { useAudioPlayerStatus, type AudioPlayer } from 'expo-audio';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export type AudioPanelMode = 'compact' | 'expanded' | 'sidebar';

interface SyncedAudioBarProps {
    mode: AudioPanelMode;
    isDark: boolean;
    syncedPage: number | null;
    currentPage: number;
    autoSync: boolean;
    onToggleAutoSync?: () => void;
    onSwitchToPdf?: () => void;
    onPositionMsChange?: (positionMs: number) => void;
}

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
const TEXT_COLOR = '#FFFFFF';
const SECONDARY_TEXT_COLOR = '#86efac';
const GLOW_COLOR = '#4ade80';

function formatTime(ms: number): string {
    const totalSeconds = Math.max(0, Math.floor((ms || 0) / 1000));
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

export const SyncedAudioBar: React.FC<SyncedAudioBarProps> = (props) => {
    const { player, currentUri } = useAudio();
    if (!player || !currentUri) {
        return (
            <View
                style={[
                    styles.emptyBar,
                    {
                        backgroundColor: props.isDark ? '#0f172a' : '#f1f5f9',
                        borderTopColor: props.isDark ? '#1e293b' : '#e2e8f0',
                    },
                ]}
            >
                <Ionicons name="headset-outline" size={18} color="#64748b" />
                <Text style={styles.emptyText}>No audio lesson active</Text>
            </View>
        );
    }

    return <SyncedAudioBarInner {...props} player={player} />;
};

const SyncedAudioBarInner: React.FC<SyncedAudioBarProps & { player: AudioPlayer }> = ({
    player,
    mode,
    syncedPage,
    currentPage,
    autoSync,
    onToggleAutoSync,
    onSwitchToPdf,
    onPositionMsChange,
}) => {
    const {
        isPlaying,
        isLoading,
        currentUri,
        currentTitle,
        currentFileId,
        playbackRate,
        playSound,
        pauseSound,
        seekScroll,
        skip,
        nextTrack,
        previousTrack,
        setPlaybackRate,
        currentQueue,
    } = useAudio();

    const [showTrackList, setShowTrackList] = useState(false);

    const status = useAudioPlayerStatus(player);
    const positionMs =
        typeof status.currentTime === 'number' && !isNaN(status.currentTime)
            ? Math.round(status.currentTime * 1000)
            : 0;

    const parsedNum = parseInt((currentTitle || currentFileId || '').replace(/\D/g, ''), 10);
    const lessonNumber = !isNaN(parsedNum) && parsedNum > 0 ? parsedNum : 1;
    const rawDurationMs =
        typeof status.duration === 'number' && !isNaN(status.duration) && status.duration > 0
            ? Math.round(status.duration * 1000)
            : 0;
    const durationMs = rawDurationMs > 0 ? rawDurationMs : getAudioDuration(lessonNumber);

    const audioFiles = currentQueue.filter((file) => file.type === 'audio');
    const trackName = (currentTitle || 'Audio').replace(/\.mp3$/i, '');

    const lastReportedSecRef = useRef(-1);
    useEffect(() => {
        const sec = Math.floor(positionMs / 500);
        if (sec !== lastReportedSecRef.current) {
            lastReportedSecRef.current = sec;
            onPositionMsChange?.(positionMs);
        }
    }, [positionMs, onPositionMsChange]);

    const handlePlayPause = () => {
        if (isPlaying) {
            pauseSound();
        } else if (currentUri) {
            playSound(currentUri, currentTitle || undefined, undefined, currentFileId || undefined);
        }
    };

    const handleSpeedCycle = () => {
        const idx = SPEEDS.indexOf(playbackRate);
        const next = SPEEDS[(idx + 1) % SPEEDS.length];
        setPlaybackRate(next);
    };

    const showSyncPill = syncedPage !== null;
    const isOutOfSync = showSyncPill && syncedPage !== currentPage;

    const queueModal = (
        <Modal
            visible={showTrackList}
            animationType="slide"
            transparent={true}
            onRequestClose={() => setShowTrackList(false)}
        >
            <View style={styles.modalOverlay}>
                <BlurView intensity={20} tint="dark" style={StyleSheet.absoluteFill} />
                <View style={[styles.modalContent, { backgroundColor: '#0f172a' }]}>
                    <View style={styles.modalHeader}>
                        <Text style={[styles.modalTitle, { color: '#f8fafc' }]}>Course Queue</Text>
                        <TouchableOpacity
                            onPress={() => setShowTrackList(false)}
                            style={styles.closeIcon}
                            activeOpacity={0.7}
                        >
                            <Ionicons name="close" size={22} color="#f8fafc" />
                        </TouchableOpacity>
                    </View>
                    <FlatList
                        data={audioFiles}
                        keyExtractor={(item) => item.id}
                        showsVerticalScrollIndicator={false}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                style={[
                                    styles.trackItem,
                                    {
                                        backgroundColor:
                                            item.id === currentFileId
                                                ? 'rgba(34, 197, 94, 0.15)'
                                                : 'rgba(255, 255, 255, 0.03)',
                                        borderColor:
                                            item.id === currentFileId
                                                ? 'rgba(34, 197, 94, 0.4)'
                                                : 'rgba(255, 255, 255, 0.05)',
                                    },
                                ]}
                                onPress={() => {
                                    let playUri = item.url ? getAudioUriSync(item.url) : '';
                                    if (!playUri) {
                                        const partNum = parseInt(item.name.replace(/\D/g, ''), 10);
                                        playUri = getAudioUriSync(partNum);
                                    }
                                    playSound(playUri, item.name, undefined, item.id);
                                    setShowTrackList(false);
                                }}
                            >
                                <View
                                    style={[
                                        styles.trackStatusIcon,
                                        {
                                            backgroundColor:
                                                item.id === currentFileId
                                                    ? '#22c55e'
                                                    : 'rgba(255,255,255,0.08)',
                                        },
                                    ]}
                                >
                                    <Ionicons
                                        name={
                                            item.id === currentFileId
                                                ? 'volume-high'
                                                : 'musical-note'
                                        }
                                        size={16}
                                        color={
                                            item.id === currentFileId ? '#FFFFFF' : '#94a3b8'
                                        }
                                    />
                                </View>
                                <Text
                                    style={[
                                        styles.trackName,
                                        {
                                            color:
                                                item.id === currentFileId ? GLOW_COLOR : '#f8fafc',
                                            fontWeight: item.id === currentFileId ? '700' : '500',
                                        },
                                    ]}
                                    numberOfLines={1}
                                >
                                    {item.name}
                                </Text>
                            </TouchableOpacity>
                        )}
                    />
                </View>
            </View>
        </Modal>
    );

    if (mode === 'expanded' || mode === 'sidebar') {
        const isSidebar = mode === 'sidebar';
        return (
            <View style={isSidebar ? styles.sidebarOuter : styles.expandedOuter}>
                <LinearGradient
                    colors={['rgba(2, 6, 23, 0.98)', 'rgba(6, 78, 59, 0.85)', 'rgba(2, 6, 23, 0.98)']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={StyleSheet.absoluteFill}
                />

                <View style={styles.expandedBadge}>
                    <LinearGradient
                        colors={['#22c55e', '#15803d']}
                        style={StyleSheet.absoluteFill}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    />
                    <Ionicons name="musical-notes" size={36} color="#fff" />
                </View>

                <Text style={styles.expandedTitle} numberOfLines={2}>
                    {trackName}
                </Text>

                <Text style={styles.expandedSubtitle}>
                    {isPlaying ? 'Playing Audio Lesson' : 'Paused'}
                </Text>

                {showSyncPill && (
                    <TouchableOpacity
                        onPress={onToggleAutoSync}
                        style={[
                            styles.syncChip,
                            {
                                backgroundColor: autoSync
                                    ? 'rgba(74, 222, 128, 0.14)'
                                    : 'rgba(245, 158, 11, 0.16)',
                                borderColor: autoSync ? GLOW_COLOR : '#f59e0b',
                            },
                        ]}
                        activeOpacity={0.75}
                    >
                        <Ionicons
                            name={autoSync ? 'sync' : 'hand-left-outline'}
                            size={14}
                            color={autoSync ? GLOW_COLOR : '#fbbf24'}
                        />
                        <Text
                            style={[
                                styles.syncChipText,
                                { color: autoSync ? GLOW_COLOR : '#fbbf24' },
                            ]}
                        >
                            {autoSync
                                ? `Synced to Page ${syncedPage}`
                                : `Manual Page ${currentPage} • Tap to Sync (p. ${syncedPage})`}
                        </Text>
                    </TouchableOpacity>
                )}

                <View style={styles.expandedSliderWrap}>
                    <Slider
                        style={styles.slider}
                        minimumValue={0}
                        maximumValue={durationMs > 0 ? durationMs : 100}
                        disabled={durationMs === 0}
                        value={Math.min(positionMs, durationMs)}
                        onSlidingComplete={seekScroll}
                        minimumTrackTintColor={GLOW_COLOR}
                        maximumTrackTintColor="rgba(255, 255, 255, 0.15)"
                        thumbTintColor={GLOW_COLOR}
                    />
                    <View style={styles.timeLabelContainer}>
                        <Text style={styles.timeLabel}>{formatTime(positionMs)}</Text>
                        <Text style={styles.timeLabel}>{formatTime(durationMs)}</Text>
                    </View>
                </View>

                <View style={styles.expandedControls}>
                    <TouchableOpacity onPress={previousTrack} style={styles.skipBtn}>
                        <Ionicons name="play-skip-back" size={22} color={GLOW_COLOR} />
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => skip(-10)} style={styles.seekBtn}>
                        <Ionicons name="play-back" size={16} color={SECONDARY_TEXT_COLOR} />
                        <Text style={[styles.seekText, { marginTop: -2 }]}>-10s</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={handlePlayPause}
                        style={styles.mainPlayBtn}
                        activeOpacity={0.85}
                    >
                        <LinearGradient
                            colors={[GLOW_COLOR, '#15803d']}
                            style={StyleSheet.absoluteFill}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                        />
                        {isLoading ? (
                            <ActivityIndicator color="#fff" size="small" />
                        ) : (
                            <Ionicons
                                name={isPlaying ? 'pause' : 'play'}
                                size={28}
                                color="#fff"
                                style={!isPlaying ? { marginLeft: 3 } : undefined}
                            />
                        )}
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => skip(10)} style={styles.seekBtn}>
                        <Ionicons name="play-forward" size={16} color={SECONDARY_TEXT_COLOR} />
                        <Text style={[styles.seekText, { marginTop: -2 }]}>+10s</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={nextTrack} style={styles.skipBtn}>
                        <Ionicons name="play-skip-forward" size={22} color={GLOW_COLOR} />
                    </TouchableOpacity>
                </View>

                <View style={styles.expandedFooter}>
                    <TouchableOpacity onPress={handleSpeedCycle} style={styles.speedBtn}>
                        <Text style={styles.speedText}>{playbackRate}x</Text>
                    </TouchableOpacity>

                    {audioFiles.length > 0 && (
                        <TouchableOpacity
                            onPress={() => setShowTrackList(true)}
                            style={styles.iconBtn}
                        >
                            <Ionicons name="list" size={20} color={TEXT_COLOR} />
                        </TouchableOpacity>
                    )}

                    {!isSidebar && onSwitchToPdf && (
                        <TouchableOpacity
                            onPress={onSwitchToPdf}
                            style={styles.backToPdfBtn}
                        >
                            <Ionicons name="book-outline" size={16} color="#fff" />
                            <Text style={styles.backToPdfText}>Read Kitab (p. {currentPage})</Text>
                        </TouchableOpacity>
                    )}
                </View>

                {queueModal}
            </View>
        );
    }

    // Compact mode matching the exact MiniPlayer floating emerald capsule style
    return (
        <View style={styles.outerWrapper}>
            <BlurView intensity={95} tint="dark" style={styles.container}>
                <LinearGradient
                    colors={['rgba(2, 6, 23, 0.95)', 'rgba(6, 78, 59, 0.75)', 'rgba(2, 6, 23, 0.95)']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={StyleSheet.absoluteFill}
                />
                <LinearGradient
                    colors={['transparent', 'rgba(34, 197, 94, 0.1)', 'transparent']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={[StyleSheet.absoluteFill, { transform: [{ skewX: '-15deg' }] }]}
                />

                {/* Header Row */}
                <View style={styles.header}>
                    <View style={styles.titleInfo}>
                        <View style={styles.iconBox}>
                            <LinearGradient
                                colors={['#22c55e', '#15803d']}
                                style={StyleSheet.absoluteFill}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                            />
                            <Ionicons name="musical-notes" size={18} color="#FFFFFF" />
                        </View>
                        <View style={styles.textContainer}>
                            <Text style={styles.title} numberOfLines={1}>
                                {trackName}
                            </Text>
                            <Text style={styles.subtitle}>
                                {isPlaying ? 'Playing Audio Lesson' : 'Paused'}
                            </Text>
                        </View>
                    </View>

                    <View style={styles.headerButtons}>
                        <TouchableOpacity
                            onPress={handleSpeedCycle}
                            style={styles.speedBtn}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.speedText}>{playbackRate}x</Text>
                        </TouchableOpacity>
                        {audioFiles.length > 0 && (
                            <TouchableOpacity
                                onPress={() => setShowTrackList(true)}
                                style={styles.iconBtn}
                                activeOpacity={0.7}
                            >
                                <Ionicons name="list" size={20} color={TEXT_COLOR} />
                            </TouchableOpacity>
                        )}
                        <TouchableOpacity
                            onPress={handlePlayPause}
                            style={styles.playBtn}
                            activeOpacity={0.8}
                        >
                            <LinearGradient
                                colors={[GLOW_COLOR, '#15803d']}
                                style={StyleSheet.absoluteFill}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                            />
                            {isLoading ? (
                                <ActivityIndicator color="#FFFFFF" size="small" />
                            ) : (
                                <Ionicons
                                    name={isPlaying ? 'pause' : 'play'}
                                    size={24}
                                    color="#FFFFFF"
                                    style={!isPlaying ? { marginLeft: 2 } : undefined}
                                />
                            )}
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Slider Section */}
                <View style={styles.sliderSection}>
                    <Slider
                        style={styles.slider}
                        minimumValue={0}
                        maximumValue={durationMs > 0 ? durationMs : 100}
                        disabled={durationMs === 0}
                        value={Math.min(positionMs, durationMs)}
                        onSlidingComplete={seekScroll}
                        minimumTrackTintColor={GLOW_COLOR}
                        maximumTrackTintColor="rgba(255, 255, 255, 0.15)"
                        thumbTintColor={GLOW_COLOR}
                    />
                    <View style={styles.timeLabelContainer}>
                        <Text style={styles.timeLabel}>{formatTime(positionMs)}</Text>
                        {durationMs > 0 ? (
                            <Text style={styles.timeLabel}>{formatTime(durationMs)}</Text>
                        ) : (
                            <ActivityIndicator
                                size="small"
                                color={SECONDARY_TEXT_COLOR}
                                style={{ transform: [{ scale: 0.6 }] }}
                            />
                        )}
                    </View>
                </View>

                {/* Controls Row (same layout as MiniPlayer) */}
                <View style={styles.controlsRow}>
                    <TouchableOpacity
                        onPress={previousTrack}
                        style={styles.skipBtn}
                        hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                        activeOpacity={0.7}
                    >
                        <Ionicons name="play-skip-back" size={22} color={GLOW_COLOR} />
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => skip(-10)}
                        style={styles.seekBtn}
                        hitSlop={{ top: 12, bottom: 12, left: 8, right: 8 }}
                        activeOpacity={0.7}
                    >
                        <Ionicons name="play-back" size={16} color={SECONDARY_TEXT_COLOR} />
                        <Text style={[styles.seekText, { marginTop: -2 }]}>-10s</Text>
                    </TouchableOpacity>

                    <View style={styles.centerFiller}>
                        {isOutOfSync && onToggleAutoSync && (
                            <TouchableOpacity
                                onPress={onToggleAutoSync}
                                style={styles.resyncPill}
                                activeOpacity={0.8}
                            >
                                <Ionicons name="sync" size={12} color="#fff" />
                                <Text style={styles.resyncText}>p.{syncedPage}</Text>
                            </TouchableOpacity>
                        )}
                    </View>

                    <TouchableOpacity
                        onPress={() => skip(10)}
                        style={styles.seekBtn}
                        hitSlop={{ top: 12, bottom: 12, left: 8, right: 8 }}
                        activeOpacity={0.7}
                    >
                        <Ionicons name="play-forward" size={16} color={SECONDARY_TEXT_COLOR} />
                        <Text style={[styles.seekText, { marginTop: -2 }]}>+10s</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={nextTrack}
                        style={styles.skipBtn}
                        hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                        activeOpacity={0.7}
                    >
                        <Ionicons name="play-skip-forward" size={22} color={GLOW_COLOR} />
                    </TouchableOpacity>
                </View>
            </BlurView>

            {queueModal}
        </View>
    );
};

const styles = StyleSheet.create({
    emptyBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        paddingVertical: 14,
        borderTopWidth: 1,
    },
    emptyText: {
        fontSize: 13,
        color: '#64748b',
        fontWeight: '500',
    },
    outerWrapper: {
        paddingHorizontal: 10,
        paddingTop: 6,
        paddingBottom: 8,
        backgroundColor: 'transparent',
        elevation: 20,
        shadowColor: '#10b981',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.25,
        shadowRadius: 14,
    },
    container: {
        paddingTop: 14,
        paddingBottom: 14,
        paddingHorizontal: 16,
        borderRadius: 24,
        borderWidth: 1.5,
        borderColor: 'rgba(74, 222, 128, 0.15)',
        overflow: 'hidden',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    titleInfo: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 10,
    },
    iconBox: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    textContainer: {
        flex: 1,
    },
    title: {
        fontSize: 15,
        fontWeight: '800',
        color: '#FFFFFF',
        letterSpacing: -0.4,
    },
    subtitle: {
        fontSize: 11,
        color: '#86efac',
        marginTop: 2,
        fontWeight: '500',
    },
    headerButtons: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    iconBtn: {
        width: 36,
        height: 36,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 18,
        backgroundColor: 'rgba(255,255,255,0.08)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    playBtn: {
        width: 44,
        height: 44,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 22,
        overflow: 'hidden',
        elevation: 8,
        shadowColor: '#10b981',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
    },
    sliderSection: {
        marginBottom: 8,
    },
    slider: {
        height: 24,
        marginHorizontal: -8,
    },
    timeLabelContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: -4,
        paddingHorizontal: 2,
    },
    timeLabel: {
        fontSize: 10,
        fontWeight: '700',
        color: '#86efac',
        letterSpacing: 0.5,
    },
    controlsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    centerFiller: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    resyncPill: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: '#d97706',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 14,
    },
    resyncText: {
        color: '#fff',
        fontSize: 11,
        fontWeight: '700',
    },
    skipBtn: {
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    seekBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.05)',
    },
    seekText: {
        fontSize: 10,
        fontWeight: '800',
        color: '#86efac',
    },
    speedBtn: {
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 12,
        backgroundColor: 'rgba(255,255,255,0.08)',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    speedText: {
        fontSize: 11,
        fontWeight: '900',
        color: '#4ade80',
    },
    // Expanded & Sidebar modes
    expandedOuter: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 24,
        overflow: 'hidden',
    },
    sidebarOuter: {
        width: 320,
        borderLeftWidth: 1,
        borderLeftColor: 'rgba(74, 222, 128, 0.15)',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
        overflow: 'hidden',
    },
    expandedBadge: {
        width: 76,
        height: 76,
        borderRadius: 38,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 18,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    expandedTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: '#FFFFFF',
        textAlign: 'center',
        marginBottom: 6,
    },
    expandedSubtitle: {
        fontSize: 12,
        fontWeight: '500',
        color: '#86efac',
        marginBottom: 14,
    },
    syncChip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        borderWidth: 1,
        marginBottom: 18,
    },
    syncChipText: {
        fontSize: 12,
        fontWeight: '700',
    },
    expandedSliderWrap: {
        width: '100%',
        marginBottom: 18,
    },
    expandedControls: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        maxWidth: 280,
        marginBottom: 22,
    },
    mainPlayBtn: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    expandedFooter: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    backToPdfBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: '#15803d',
        paddingHorizontal: 16,
        paddingVertical: 9,
        borderRadius: 18,
    },
    backToPdfText: {
        color: '#fff',
        fontSize: 13,
        fontWeight: '700',
    },
    // Queue Modal
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(2, 6, 23, 0.8)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        height: '70%',
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        padding: 24,
        borderTopWidth: 1.5,
        borderColor: 'rgba(74, 222, 128, 0.15)',
        elevation: 25,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    modalTitle: {
        fontSize: 22,
        fontWeight: '900',
        letterSpacing: -0.8,
    },
    closeIcon: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: 'rgba(255,255,255,0.08)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    trackItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 14,
        borderRadius: 16,
        marginBottom: 8,
        borderWidth: 1,
    },
    trackStatusIcon: {
        width: 32,
        height: 32,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    trackName: {
        fontSize: 14,
        flex: 1,
        letterSpacing: -0.2,
    },
});
