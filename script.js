function encryptSHA1() {
    let text = document.getElementById("inputText").value;

    if (text.trim() === "") {
        alert("Please enter text to encrypt.");
        return;
    }

    sha1(text).then(hash => {
        document.getElementById("outputHash").value = hash;
    });
}

// Using browser crypto API
async function sha1(message) {
    const msgBuffer = new TextEncoder().encode(message);
    const hashBuffer = await crypto.subtle.digest("SHA-1", msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
}
