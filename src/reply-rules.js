function isReplyToForwardedStudentMessage(message) {
  if (!message || !message.reply_to_message) {
    return false;
  }

  return Boolean(message.reply_to_message.message_id);
}

function getRepresentativeReplyGuidance() {
  return (
    "📩 ለተማሪው ምላሽ ለመስጠት፡\n\n" +
    "↩️ የደረሰዎትን የተማሪ መልዕክት ይምረጡ፣ ከዚያ Reply / መልስ ይጫኑ።\n\n" +
    "ወይም /my_pending ብለው ያልተመለሱ መልዕክቶችን ተመልክተው [↩ መልስ] ቁልፍ ይጫኑ።"
  );
}

module.exports = {
  isReplyToForwardedStudentMessage,
  getRepresentativeReplyGuidance,
};
