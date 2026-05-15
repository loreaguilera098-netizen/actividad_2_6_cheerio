const isValidUrl = (url) => {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
};

const isNonEmptyHtml = (html) => {
    return html && typeof html === 'string' && html.trim().length > 100;
};

module.exports = { isValidUrl, isNonEmptyHtml };