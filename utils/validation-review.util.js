const SPAM_PATTERNS = [
  /(.)\\1{4,}/,
  /^[^a-zA-ZÀ-ỹ0-9]+$/,
];

export const quickSpamCheck = (text) => {
  if (!text || text.trim().length < 5) {
    return { isSpam: true, reason: "Nội dung quá ngắn" };
  }
  for (const pattern of SPAM_PATTERNS) {
    if (pattern.test(text)) {
      return { isSpam: true, reason: "Phát hiện spam pattern" };
    }
  }
  return { isSpam: false };
};