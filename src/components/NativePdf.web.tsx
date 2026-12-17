import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface NativePdfProps {
    url: string;
    remoteUrl?: string;
    targetPage?: number;
    zoom?: number;
    onPageChanged?: (page: number) => void;
    onLoadComplete?: (totalPages: number) => void;
    onError?: (message: string) => void;
}

/**
 * Web fallback for NativePdf using an embedded iframe with #page=N support.
 */
const NativePdf: React.FC<NativePdfProps> = ({
    url,
    remoteUrl,
    targetPage = 1,
    onLoadComplete,
    onError,
}) => {
    const colorScheme = useColorScheme() ?? 'light';
    const [hasError, setHasError] = useState(false);

    const effectiveUrl = url || remoteUrl || '';
    const pageUrl = effectiveUrl ? `${effectiveUrl.split('#')[0]}#page=${Math.max(1, targetPage)}` : '';

    useEffect(() => {
        setHasError(!effectiveUrl);
        if (!effectiveUrl) {
            onError?.('No PDF URL available');
        }
    }, [effectiveUrl]);

    const handleOpenExternal = () => {
        if (pageUrl) {
            Linking.openURL(pageUrl);
        }
    };

    if (hasError || !pageUrl) {
        return (
            <View style={[styles.errorContainer, { backgroundColor: colorScheme === 'dark' ? '#151718' : '#f8fafc' }]}>
                <Ionicons name="document-text-outline" size={56} color="#1a6b3c" />
                <Text style={[styles.errorTitle, { color: colorScheme === 'dark' ? '#fff' : '#111' }]}>
                    PDF Unavailable
                </Text>
                <Text style={styles.errorSubtext}>
                    Could not locate the PDF file for this lesson.
                </Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {/* @ts-ignore - iframe is valid in react-native-web */}
            <iframe
                key={pageUrl}
                src={pageUrl}
                title="Kitab PDF Reader"
                style={{
                    width: '100%',
                    height: '100%',
                    border: 'none',
                    backgroundColor: colorScheme === 'dark' ? '#151718' : '#f8fafc',
                }}
                onLoad={() => onLoadComplete?.(0)}
                onError={() => {
                    setHasError(true);
                    onError?.('Failed to load PDF in browser');
                }}
            />
            <TouchableOpacity style={styles.webOpenBtn} onPress={handleOpenExternal} activeOpacity={0.8}>
                <Ionicons name="open-outline" size={16} color="#fff" />
                <Text style={styles.webOpenText}>Open Tab</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        position: 'relative',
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
    },
    webOpenBtn: {
        position: 'absolute',
        bottom: 16,
        right: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: '#1a6b3c',
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
    },
    webOpenText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '600',
    },
});

export default NativePdf;

