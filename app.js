import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import {getDatabase, ref, push} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js"
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-analytics.js";

const firebaseConfig = {
    apiKey: "AIzaSyARENZFGVOQHEwUomlUabCzE9mQBVmR3f0",
    authDomain: "form-e0581.firebaseapp.com",
    databaseURL: "https://form-e0581-default-rtdb.firebaseio.com",
    projectId: "form-e0581",
    storageBucket: "form-e0581.firebasestorage.app",
    messagingSenderId: "108896975087",
    appId: "1:108896975087:web:95cf26a0fe82e09116831a",
    measurementId: "G-MN7Z9ET9PJ"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

const feedbackform = document.getElementById("feedbackform");

feedbackform.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value ;
    const fName = document.getElementById("fName").value ;
    const gender = document.getElementById("gender").value ;
    const date = document.getElementById("date").value ;
    const email = document.getElementById("email").value ;
    const rating = document.getElementById("rating").value ;
    const message = document.getElementById("message").value ;

    push(ref(db, "feedback"), {name, fName, gender, date, email, rating, message})
    .then(() => {
        alert("Thank you for your feedback!");
        feedbackform.reset ;
    })
    .catch((error) => {
        alert("Error submitting feedback: " + error.message);
    })
})
