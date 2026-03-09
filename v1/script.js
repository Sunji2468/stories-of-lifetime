const modal = document.getElementById('modalOverlay');
const form = document.getElementById('milestoneForm');
const grid = document.getElementById('memoryGrid');
let selectedImgSrc = "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=600";

// Load memories on startup
window.onload = () => {
    const saved = JSON.parse(localStorage.getItem('myStories')) || [];
    saved.forEach(s => renderCard(s));
};

// Modal Controls
document.getElementById('openModalBtn').onclick = () => {
    form.reset();
    document.getElementById('editId').value = "";
    document.getElementById('modalTitle').innerText = "New Story";
    modal.style.display = 'flex';
};
document.getElementById('closeBtn').onclick = () => modal.style.display = 'none';

// Image Picker
document.querySelectorAll('.selectable-img').forEach(img => {
    img.onclick = () => {
        document.querySelectorAll('.selectable-img').forEach(i => i.classList.remove('active'));
        img.classList.add('active');
        selectedImgSrc = img.dataset.src;
    };
});

form.onsubmit = (e) => {
    e.preventDefault();
    const file = document.getElementById('mUpload').files[0];
    
    if (file) {
        const reader = new FileReader();
        reader.onload = (ev) => processData(ev.target.result);
        reader.readAsDataURL(file);
    } else {
        processData(selectedImgSrc);
    }
};

function processData(img) {
    const editId = document.getElementById('editId').value;
    let stories = JSON.parse(localStorage.getItem('myStories')) || [];

    const storyData = {
        id: editId ? Number(editId) : Date.now(),
        title: document.getElementById('mTitle').value,
        date: document.getElementById('mDate').value,
        cat: document.getElementById('mCategory').value,
        catName: document.getElementById('mCategory').options[document.getElementById('mCategory').selectedIndex].text,
        desc: document.getElementById('mDesc').value,
        img: img
    };

    if (editId) {
        stories = stories.map(s => s.id === storyData.id ? storyData : s);
    } else {
        stories.push(storyData);
    }

    localStorage.setItem('myStories', JSON.stringify(stories));
    location.reload(); 
}

function renderCard(s) {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
        <div class="card-tag ${s.cat}">
            <span>${s.catName}</span>
            <div class="card-actions">
                <button class="action-btn" onclick="editStory(${s.id})">✏️</button>
                <button class="action-btn" onclick="deleteStory(${s.id})">🗑️</button>
            </div>
        </div>
        <div class="card-img"><img src="${s.img}"></div>
        <div class="card-content">
            <h3>${s.title}</h3>
            <small>${s.date}</small>
            <p>${s.desc}</p>
        </div>
    `;
    grid.prepend(card);
}

window.deleteStory = (id) => {
    if(confirm("Delete this story?")) {
        let stories = JSON.parse(localStorage.getItem('myStories')).filter(s => s.id !== id);
        localStorage.setItem('myStories', JSON.stringify(stories));
        location.reload();
    }
};

window.editStory = (id) => {
    const s = JSON.parse(localStorage.getItem('myStories')).find(s => s.id === id);
    document.getElementById('mTitle').value = s.title;
    document.getElementById('mDate').value = s.date;
    document.getElementById('mDesc').value = s.desc;
    document.getElementById('editId').value = s.id;
    document.getElementById('modalTitle').innerText = "Edit Story";
    modal.style.display = 'flex';
};