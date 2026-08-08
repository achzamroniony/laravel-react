/**
 * Format a date string to a more readable format.
 * 
 * @param {string|Date} date 
 * @returns {string} Formatted date (e.g. "January 1, 2024")
 */
export function formatDate(date) {
    if (!date) return '';
    
    return new Intl.DateTimeFormat('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    }).format(new Date(date));
}
