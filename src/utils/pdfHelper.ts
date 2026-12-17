import * as FileSystem from 'expo-file-system/legacy';
import * as IntentLauncher from 'expo-intent-launcher';
import * as Sharing from 'expo-sharing';
import { Platform } from 'react-native';

/**
 * Open a local PDF file in the device's native PDF viewer app
 * (Google Drive PDF viewer, Adobe Reader, Samsung PDF, etc.)
 */
export async function openPdfExternally(fileUri: string): Promise<boolean> {
    if (!fileUri) {
        console.warn('openPdfExternally called with empty URI');
        return false;
    }

    try {
        if (Platform.OS === 'android') {
            try {
                // Ensure content:// URI for Android 7.0+ FileProvider
                const contentUri = await FileSystem.getContentUriAsync(fileUri);
                await IntentLauncher.startActivityAsync('android.intent.action.VIEW', {
                    data: contentUri,
                    flags: 1, // FLAG_GRANT_READ_URI_PERMISSION
                    type: 'application/pdf',
                });
                return true;
            } catch (androidErr) {
                console.warn('Android IntentLauncher failed, trying Sharing fallback:', androidErr);
            }
        }

        // Sharing fallback (works on iOS and Android)
        const isSharingAvailable = await Sharing.isAvailableAsync();
        if (isSharingAvailable) {
            await Sharing.shareAsync(fileUri, {
                mimeType: 'application/pdf',
                dialogTitle: 'ክፈት / Open PDF',
                UTI: 'com.adobe.pdf',
            });
            return true;
        }
    } catch (e) {
        console.error('Error opening PDF externally:', e);
    }
    return false;
}
