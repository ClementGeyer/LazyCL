import * as admin from "firebase-admin";
import * as functions from "firebase-functions";
import * as express from "express";

const app = express();

admin.initializeApp({
  credential: admin.credential.cert({
    privateKey: functions.config().private.key.replace(/\\n/g, "\n"),
    projectId: functions.config().project.id,
    clientEmail: functions.config().client.email,
  }),
  databaseURL: "https://[your_project_id].firebaseio.com",
});

const db = admin.firestore();

exports.createCheckoutSession = functions.https.onCall(async (data) => {
    // eslint-disable-next-line  @typescript-eslint/no-var-requires
    const stripe = require("stripe")(functions.config().stripe.secret_key);
    const session = await stripe.checkout.sessions.create({
        line_items: [
            {
            price_data: {
                currency: "usd",
                product_data: {
                name: "Cover Letters",
                },
                unit_amount: 199,
            },
            quantity: 1,
            },
        ],
        mode: "payment",
        success_url: "http://lazycl.web.app/success?id={CHECKOUT_SESSION_ID}",
        cancel_url: "https://lazycl.web.app/cancel",
    });
    const parsedData = JSON.parse(data.body);
    const entry = db.collection("CoverLetters").doc(session.id);
    const entryObject = {
        id: session.id,
        formData: parsedData.formData,
        letters: parsedData.letters,
    };
    entry.set(entryObject);
    return session.url;
});

exports.getLettersText = functions.https.onCall(async (data) => {
    const id = JSON.parse(data.body).id;
    const docRef = db.collection("CoverLetters").doc(id);
    let lettersRaw;
    await docRef.get().then((doc) => {
        if (doc.exists) {
            lettersRaw = doc.data();
        }
    });
    return lettersRaw;
});

const openaiGenerationKey = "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";

exports.getOpenAIGenerationKey = functions.https.onCall(async () => {
    return openaiGenerationKey;
});

const firestoreInitializeInfos = {
    apiKey: "AIzaSyCmmMlxHlHbagocYN6w9VYF-gtDT6u5YL0",
    authDomain: "lazycl.firebaseapp.com",
    projectId: "lazycl",
    storageBucket: "lazycl.appspot.com",
    messagingSenderId: "1064002362545",
    appId: "1:1064002362545:web:6c2c837aba303a16805690",
    measurementId: "G-R1KTGX91T0",
};

exports.getFirestoreInitializeInfos = functions.https.onCall(async () => {
    return firestoreInitializeInfos;
});

exports.app = functions.https.onRequest(app);
