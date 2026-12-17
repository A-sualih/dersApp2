export interface PdfPageMarker {
    /** Audio playback position in milliseconds where this PDF page begins */
    timeMs: number;
    /** 1-based PDF page number */
    page: number;
}

export interface LessonPdfMapping {
    /** Lesson file ID (e.g. 'audio-qawaid-5') */
    lessonId: string;
    /** Associated PDF file ID (e.g. 'pdf-qawaidul-muthla') */
    pdfId: string;
    /** Bundled PDF key or URL (e.g. 'qawaid' or 'mutaqad') */
    pdfKey: string;
    /** Display name of the PDF Kitab */
    pdfName: string;
    /** Exact starting PDF page for this lesson (leave undefined until verified) */
    startPage?: number;
    /** Optional sorted list of audio-to-page timestamp markers */
    pageMarkers?: PdfPageMarker[];
}

export interface DriveFile {
    id: string;
    name: string;
    type: 'audio' | 'pdf';
    url: string;
    /** Associated PDF file ID for audio lessons */
    pdfId?: string;
    /** The PDF page where this audio lesson starts. Set manually per file. */
    pdfPage?: number;
    /** Optional audio-to-page timestamp markers for automatic page turns */
    pageMarkers?: PdfPageMarker[];
}

export interface FileStatus {
    downloaded: boolean;
    localUri: string | null;
}

export interface Category {
    id: string;
    title: string;
    description?: string;
    files: DriveFile[];
}
