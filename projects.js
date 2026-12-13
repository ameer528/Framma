import { db } from "./firebase-config.js";
import { collection, getDocs, query, orderBy } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Builds one project card (safe: no raw HTML is inserted)
function buildCard(p) {
  var card = document.createElement('article');
  card.className = 'card work tilt reveal show';

  if (p.image && p.image.indexOf('data:image/') === 0) {
    var img = document.createElement('img');
    img.className = 'thumb';
    img.alt = p.title || 'Project';
    img.src = p.image;
    card.appendChild(img);
  }

  var h = document.createElement('h3');
  h.textContent = p.title || '';
  card.appendChild(h);

  var d = document.createElement('p');
  d.textContent = p.description || '';
  card.appendChild(d);

  if (p.link && p.link.indexOf('http') === 0) {
    var a = document.createElement('a');
    a.className = 'visit';
    a.href = p.link;
    a.target = '_blank';
    a.rel = 'noopener';
    a.textContent = 'View project →';
    card.appendChild(a);
  }
  return card;
}

// Loads your projects from the database and shows them in "Selected work"
async function loadProjects() {
  var grid = document.querySelector('#work .grid');
  if (!grid) return;
  try {
    var snap = await getDocs(query(collection(db, 'projects'), orderBy('createdAt', 'desc')));
    grid.textContent = '';
    if (snap.empty) {
      var empty = document.createElement('p');
      empty.className = 'empty';
      empty.textContent = 'New projects coming soon.';
      grid.appendChild(empty);
      return;
    }
    snap.forEach(function (docSnap) {
      grid.appendChild(buildCard(docSnap.data()));
    });
    if (window.setupTilt) window.setupTilt();
  } catch (err) {
    console.error(err);
  }
}

loadProjects();
