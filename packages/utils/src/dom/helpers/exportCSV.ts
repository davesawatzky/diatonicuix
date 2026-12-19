import saveAs from './saveAs';

type LegacyNavigator = Navigator & { msSaveOrOpenBlob?: (blob: Blob, filename: string) => boolean };

export default function exportCSV(csv: unknown, filename: string): void {
    const blob = new Blob([csv as BlobPart], {
        type: 'application/csv;charset=utf-8;'
    });

    const browserNavigator: LegacyNavigator = window.navigator;

    if (browserNavigator.msSaveOrOpenBlob) {
        browserNavigator.msSaveOrOpenBlob(blob, filename + '.csv');
    } else {
        const isDownloaded = saveAs({ name: filename + '.csv', src: URL.createObjectURL(blob) });

        if (!isDownloaded) {
            window.open(encodeURI('data:text/csv;charset=utf-8,' + (csv as string)));
        }
    }
}
