/*
  Add this to your existing HELA AI page.
  1) Replace the old samples/reply() demo logic with this request function.
  2) Set FUNCTION_URL to the deployed Firebase Function URL.
  3) Keep your existing UI and CSS.
*/
const HELA_AI_FUNCTION_URL = "PASTE_YOUR_FIREBASE_FUNCTION_URL_HERE";

async function askHelaAI(question, language = "si") {
  const response = await fetch(HELA_AI_FUNCTION_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question, language })
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Request failed");
  return data;
}

/*
Example replacement inside your existing chatForm submit handler:

try {
  addMessage("පිළිතුර සොයමින්... / Searching both knowledge sources...", "bot");
  const result = await askHelaAI(q, lang);
  // Remove the temporary loading message before adding the final answer.
  const messages = document.querySelector("#messages");
  const last = messages.lastElementChild;
  if (last && last.classList.contains("bot")) last.remove();
  addMessage(result.answer, "bot");

  // Optional: render result.sources as clickable source links.
  // result.retrieval shows internal/external retrieval counts.
} catch (error) {
  addMessage(error.message || "දැනට පිළිතුර ලබාගත නොහැක.", "bot");
}
*/
