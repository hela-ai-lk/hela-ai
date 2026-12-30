const functions = require("firebase-functions");
const admin = require("firebase-admin");

admin.initializeApp();

const db = admin.firestore();

exports.askHelaAI = functions.https.onCall(async (data) => {
  try {
    const question = data.question;

    if (!question || typeof question !== "string") {
      throw new functions.https.HttpsError(
        "invalid-argument",
        "ප්‍රශ්නයක් ඇතුළත් කරන්න."
      );
    }

    const snapshot = await db
      .collection("knowledge")
      .get();

    const results = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    return {
      success: true,
      question: question,
      knowledgeCount: results.length,
      message: "හෙළ AI Knowledge Engine සම්බන්ධයි."
    };

  } catch (error) {
    console.error(error);

    throw new functions.https.HttpsError(
      "internal",
      "දත්ත ලබාගැනීමේදී දෝෂයක් ඇතිවිය."
    );
  }
});
