const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { setGlobalOptions } = require("firebase-functions/v2");
const admin = require("firebase-admin");

admin.initializeApp();

const db = admin.firestore();

setGlobalOptions({
  maxInstances: 5
});

exports.askHelaAI = onCall(async (request) => {
  try {
    const question = request.data?.question;

    if (
      typeof question !== "string" ||
      !question.trim() ||
      question.length > 2000
    ) {
      throw new HttpsError(
        "invalid-argument",
        "නිවැරදි ප්‍රශ්නයක් ඇතුළත් කරන්න."
      );
    }

    const snapshot = await db
      .collection("knowledge")
      .limit(20)
      .get();

    const knowledge = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    return {
      success: true,
      question: question.trim(),
      knowledgeCount: knowledge.length,
      message: "හෙළ AI Knowledge Database එකට සම්බන්ධයි."
    };

  } catch (error) {
    console.error("Hela AI Error:", error);

    if (error instanceof HttpsError) {
      throw error;
    }

    throw new HttpsError(
      "internal",
      "දත්ත ලබාගැනීමේදී දෝෂයක් ඇතිවිය."
    );
  }
});
