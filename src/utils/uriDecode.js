export function simplifyText(text, options = {}) {
  const {
    toLowerCase = true,
    replaceSpacesWithHyphens = false,
    removeSpecialChars = true
  } = options;
  
  if (!text) return '';
  
  // Decode URL-encoded characters
  let simplified = decodeURIComponent(text);
  
  // Replace specific symbols with words
  simplified = simplified.replace(/%20/g, ' ')
                         .replace(/&/g, ' and ')
                         .replace(/%26/g, ' and ');
  
  // Convert to lowercase if requested
  if (toLowerCase) {
    simplified = simplified.toLowerCase();
  }
  
  // Remove special characters if requested
  if (removeSpecialChars) {
    simplified = simplified.replace(/[^\w\s-]/g, '');
  }
  
  // Replace multiple spaces with single space
  simplified = simplified.replace(/\s+/g, ' ');
  
  // Trim leading and trailing spaces
  simplified = simplified.trim();
  
  // Replace spaces with hyphens if requested
  if (replaceSpacesWithHyphens) {
    simplified = simplified.replace(/\s+/g, '-');
  }
  
  return simplified
}

