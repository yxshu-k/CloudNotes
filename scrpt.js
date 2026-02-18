// Firebase Configuration (PASTE YOUR OWN VALUES HERE)
const firebaseConfig = {
  apiKey: "AIzaSyAarpKuvdoovYZ3Pd2l1yycJHnYW1Lhlt8",
  authDomain: "cloud-based-notes-storage.firebaseapp.com",
  databaseURL: "https://cloud-based-notes-storage-default-rtdb.firebaseio.com",
  projectId: "cloud-based-notes-storage",
  storageBucket: "cloud-based-notes-storage.firebasestorage.app",
  messagingSenderId: "568774456537",
  appId: "1:568774456537:web:6f096bb5d6577f61883ac8",
  measurementId: "G-XB0Q3ZY9Q0"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Reference to database
const database = firebase.database();

// Add note to Firebase
function addNote() {
  const note = document.getElementById("noteInput").value;

  if (note === "") {
    alert("Please enter a note");
    return;
  }

  database.ref("notes").push(note);
  document.getElementById("noteInput").value = "";
}

// Read notes from Firebase
database.ref("notes").on("child_added", function(snapshot) {
  const li = document.createElement("li");
  li.innerText = snapshot.val();
  document.getElementById("notesList").appendChild(li);
});
