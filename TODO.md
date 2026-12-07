# Not yet done with App Script Backend

# As I was Googling, I found a potential solution that can prevent multiple quote entries to overwrite same rows

function doPost(e) {
const lock = LockService.getScriptLock();

// tryLock returns true if it got the key within 10s, or false if busy
if (!lock.tryLock(10000)) {
return ContentService.createTextOutput(
JSON.stringify({ status: "error", message: "Server is busy, please try again." })
).setMimeType(ContentService.MimeType.JSON);
}

try {
// Your existing CRUD logic runs safely here, one user at a time!
// ...

    return ContentService.createTextOutput(
      JSON.stringify({ status: "success" })
    ).setMimeType(ContentService.MimeType.JSON);

} finally {
// Always returns the key when done, whether try succeeded or failed
lock.releaseLock();
}
}

<!-- Will check this code later -->

TODO - Need to rename my modal variable in modal-dom because browser appears to also use modal and failing to import modal-dom.js causes my code to grab window.modal

I remembered I was using an array method that returns -1 if no match found

# It was likely the findIndex - Make sure to remind me
