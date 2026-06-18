// Use the native global DOMException if available, otherwise fall back to Error.
module.exports = globalThis.DOMException || Error;
