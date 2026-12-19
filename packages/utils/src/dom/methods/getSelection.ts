export default function getSelection(): string | undefined {
    if (window.getSelection) return window.getSelection()!.toString();
    else if (document.getSelection) return document.getSelection()!.toString();

    return undefined;
}
