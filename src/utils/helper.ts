export const truncateHtmlToText = (html: string, maxLength: number): string => {
    const div = document.createElement('div');
    div.innerHTML = html;
    const text = div.textContent || div.innerText || '';
    return text.length > maxLength ? text.slice(0, maxLength) + '...' : text;
};

export const getImagePathFromString = (imagePath: string) => {
    if (!imagePath) {
        return `images/images/company_default_image.png`;
    }

    let fullPath = 'https://303356157733-dev-staff.s3.eu-central-1.amazonaws.com/staff.loc/upload/';

    for (let i = 0; i < 4; i += 1) {
        fullPath += `${imagePath[i]}/`;
    }
    fullPath += imagePath;

    return fullPath;
};

export function removeHtmlEntities(str: string) {
    return str.replace(/&[a-zA-Z0-9#]+;/g, '');
}
