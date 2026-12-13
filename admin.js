import { auth, db } from "./firebase-config.js";
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { collection, addDoc, getDocs, deleteDoc, doc, query, orderBy, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

function el(id) {
  return document.getElementById(id);
}

// Shows a green message, or a red one if isError is true
function showMessage(text, isError) {
  var m = el('msg');
  m.textContent = text;
  m.className = isError ? 'msg error' : 'msg';
}

// Logs you in
async function login(event) {
  event.preventDefault();
  try {
    await signInWithEmailAndPassword(auth, el('email').value.trim(), el('password').value);
    showMessage('', false);
  } catch (err) {
    showMessage('Wrong email or password.', true);
  }
}

// Logs you out
function logout() {
  signOut(auth);
}

// Shrinks a photo so it is small enough to store (keeps it sharp but light)
function compressImage(file) {
  return new Promise(function (resolve, reject) {
    var reader = new FileReader();
    reader.onload = function () {
      var img = new Image();
      img.onload = function () {
        var scale = Math.min(1, 900 / img.width);
        var canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.72));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// Saves a new project
async function addProject(event) {
  event.preventDefault();
  var btn = el('saveBtn');
  btn.disabled = true;
  btn.textContent = 'Saving...';
  try {
    var imageData = '';
    var file = el('image').files[0];
    if (file) {
      imageData = await compressImage(file);
    }
    await addDoc(collection(db, 'projects'), {
      title: el('title').value.trim(),
      description: el('description').value.trim(),
      link: el('link').value.trim(),
      image: imageData,
      createdAt: serverTimestamp()
    });
    el('projectForm').reset();
    showMessage('Project saved. It is now live on your site.', false);
    loadList();
  } catch (err) {
    console.error(err);
    showMessage('Could not save. Check your Firestore rules and your email.', true);
  }
  btn.disabled = false;
  btn.textContent = 'Save project';
}

// Shows all your projects with a delete button
async function loadList() {
  var list = el('list');
  list.textContent = 'Loading...';
  try {
    var snap = await getDocs(query(collection(db, 'projects'), orderBy('createdAt', 'desc')));
    list.textContent = '';
    if (snap.empty) {
      list.textContent = 'No projects yet. Add your first one above.';
      return;
    }
    snap.forEach(function (d) {
      var p = d.data();
      var row = document.createElement('div');
      row.className = 'item';
      if (p.image && p.image.indexOf('data:image/') === 0) {
        var img = document.createElement('img');
        img.src = p.image;
        row.appendChild(img);
      }
      var info = document.createElement('div');
      info.className = 'info';
      var b = document.createElement('b');
      b.textContent = p.title;
      var s = document.createElement('span');
      s.textContent = p.link || 'No link';
      info.appendChild(b);
      info.appendChild(s);
      var del = document.createElement('button');
      del.className = 'del';
      del.textContent = 'Delete';
      del.addEventListener('click', function () { removeProject(d.id); });
      row.appendChild(info);
      row.appendChild(del);
      list.appendChild(row);
    });
  } catch (err) {
    console.error(err);
    list.textContent = 'Could not load projects.';
  }
}

// Deletes one project after asking you
async function removeProject(id) {
  if (!confirm('Delete this project?')) return;
  try {
    await deleteDoc(doc(db, 'projects', id));
    showMessage('Project deleted.', false);
    loadList();
  } catch (err) {
    showMessage('Could not delete.', true);
  }
}

// Shows the login box or the dashboard depending on whether you are logged in
function updateView(user) {
  el('loginPanel').classList.toggle('hidden', !!user);
  el('dashboard').classList.toggle('hidden', !user);
  el('logoutBtn').classList.toggle('hidden', !user);
  if (user) loadList();
}

el('loginForm').addEventListener('submit', login);
el('projectForm').addEventListener('submit', addProject);
el('logoutBtn').addEventListener('click', logout);
onAuthStateChanged(auth, updateView);
