// Get HTML elements
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");

const sourceLanguage = document.getElementById("sourceLanguage");
const targetLanguage = document.getElementById("targetLanguage");

const translateBtn = document.getElementById("translateBtn");
const statusMessage = document.getElementById("status");

const inputCount = document.getElementById("inputCount");


// Character Counter
inputText.addEventListener("input", function () {
    inputCount.textContent = inputText.value.length + " / 5000";
});


// Translation Function
async function translateText() {

    const text = inputText.value.trim();

    // Check empty input
    if (text === "") {
        statusMessage.textContent = "Please enter some text.";
        return;
    }

    // Check same languages
    if (sourceLanguage.value === targetLanguage.value) {
        statusMessage.textContent = "Please select different languages.";
        return;
    }

    // Disable button while translating
    translateBtn.disabled = true;
    translateBtn.textContent = "Translating...";
    statusMessage.textContent = "Please wait...";

    try {

        // Create API URL
        const url =
            "https://api.mymemory.translated.net/get?q=" +
            encodeURIComponent(text) +
            "&langpair=" +
            sourceLanguage.value +
            "|" +
            targetLanguage.value;

        // Send request to API
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Translation request failed.");
        }

        // Get API response
        const data = await response.json();

        // Check translation status
        if (data.responseStatus !== 200) {
            throw new Error(data.responseDetails || "Translation failed.");
        }

        // Display translated text
        outputText.value = data.responseData.translatedText;

        statusMessage.textContent =
            "Translation completed successfully!";

    } catch (error) {

        statusMessage.textContent =
            "Unable to translate. Check your internet connection and try again.";

        console.error("Translation Error:", error);

    } finally {

        // Enable button again
        translateBtn.disabled = false;
        translateBtn.textContent = "✨ Translate Text";
    }
}


// Swap Languages and Text
function swapLanguages() {

    // Swap selected languages
    const tempLanguage = sourceLanguage.value;

    sourceLanguage.value = targetLanguage.value;
    targetLanguage.value = tempLanguage;

    // Swap input and output text
    const tempText = inputText.value;

    inputText.value = outputText.value;
    outputText.value = tempText;

    // Update character counter
    inputCount.textContent = inputText.value.length + " / 5000";

    statusMessage.textContent = "Languages swapped!";
}


// Clear Text
function clearInput() {

    inputText.value = "";
    outputText.value = "";

    inputCount.textContent = "0 / 5000";
    statusMessage.textContent = "";
}


// Copy Translation
async function copyTranslation() {

    if (outputText.value === "") {
        statusMessage.textContent = "Nothing to copy.";
        return;
    }

    try {

        await navigator.clipboard.writeText(outputText.value);

        statusMessage.textContent = "Translation copied successfully!";

    } catch (error) {

        // Fallback copy method
        outputText.select();
        document.execCommand("copy");

        statusMessage.textContent = "Translation copied!";
    }
}