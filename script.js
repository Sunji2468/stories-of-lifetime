const modal = document.getElementById('modalOverlay');
const addBtn = document.querySelector('.btn-add');
const closeBtn = document.getElementById('closeBtn');
const form = document.getElementById('milestoneForm');
const grid = document.querySelector('.grid-container');
let selectedImgSrc = "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=600"; 


window.addEventListener('load', () => {
    const saved = JSON.parse(localStorage.getItem('myMemories')) || [];
    saved.forEach(mem => renderCard(mem, false)); 
});

addBtn.addEventListener('click', () => modal.style.display = 'flex');
closeBtn.addEventListener('click', () => modal.style.display = 'none');


document.querySelectorAll('.selectable-img').forEach(img => {
    img.addEventListener('click', () => {
        document.querySelectorAll('.selectable-img').forEach(i => i.classList.remove('active'));
        img.classList.add('active');
        selectedImgSrc = img.getAttribute('data-src');
        document.getElementById('mUpload').value = ""; 
    });
});

function renderCard(mem, shouldSave) {
    const grid = document.querySelector('.grid-container');
    const newCard = document.createElement('div');
    newCard.classList.add('card');
    newCard.setAttribute('data-id', mem.id);
    
    newCard.innerHTML = `
        <div class="card-tag ${mem.cat}">
            <span>${mem.catName.toUpperCase()}</span>
            <div class="card-actions">
                <button class="action-btn edit-btn" onclick="openEditModal(${mem.id})">Edit</button>
                <button class="action-btn delete-btn" onclick="deleteMemory(${mem.id})">X</button>
            </div>
        </div>
        <div class="card-img"><img src="${mem.img}"></div>
        <div class="card-content">
            <h3 class="card-title">${mem.title}</h3>
            <span class="card-date">${mem.date}</span>
            <p class="card-desc">${mem.desc}</p>
        </div>
    `;
    grid.prepend(newCard);

    if (shouldSave) {
        let currentMemories = JSON.parse(localStorage.getItem('myMemories')) || [];
        currentMemories.push(mem);
        localStorage.setItem('myMemories', JSON.stringify(currentMemories));
    }
}

function deleteMemory(id) {
    if (confirm("Are you sure you want to delete this memory?")) {
        document.querySelector(`[data-id="${id}"]`).remove();
        let currentMemories = JSON.parse(localStorage.getItem('myMemories')) || [];
        currentMemories = currentMemories.filter(m => m.id !== id);
        localStorage.setItem('myMemories', JSON.stringify(currentMemories));
    }
}

function openEditModal(id) {
    let currentMemories = JSON.parse(localStorage.getItem('myMemories')) || [];
    const mem = currentMemories.find(m => m.id === id);

    if (mem) {
        // Fill form with existing data
        document.getElementById('mTitle').value = mem.title;
        document.getElementById('mDate').value = mem.date;
        document.getElementById('mCategory').value = mem.cat;
        document.getElementById('mDesc').value = mem.desc;
        document.getElementById('editId').value = mem.id; // Store ID to know we are editing
        
        selectedImgSrc = mem.img; // Keep the old image
        
        modal.style.display = 'flex';
        document.querySelector('.modal-card h2').innerText = "Edit Story";
    }
}

// --- FORM SUBMISSION (Handles both Add and Edit) ---
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const editId = document.getElementById('editId').value;
    const fileInput = document.getElementById('mUpload');

    const handleData = (imgUrl) => {
        let currentMemories = JSON.parse(localStorage.getItem('myMemories')) || [];

        if (editId) {
            // EDITING EXISTING
            const index = currentMemories.findIndex(m => m.id == editId);
            currentMemories[index] = {
                ...currentMemories[index],
                title: document.getElementById('mTitle').value,
                date: document.getElementById('mDate').value,
                cat: document.getElementById('mCategory').value,
                catName: document.getElementById('mCategory').options[document.getElementById('mCategory').selectedIndex].text,
                desc: document.getElementById('mDesc').value,
                img: imgUrl
            };
            localStorage.setItem('myMemories', JSON.stringify(currentMemories));
            location.reload(); // Refresh to show updated card
        } else {
            // ADDING NEW
            const newMemory = {
                id: Date.now(),
                title: document.getElementById('mTitle').value,
                date: document.getElementById('mDate').value,
                cat: document.getElementById('mCategory').value,
                catName: document.getElementById('mCategory').options[document.getElementById('mCategory').selectedIndex].text,
                desc: document.getElementById('mDesc').value,
                img: imgUrl
            };
            renderCard(newMemory, true);
            modal.style.display = 'none';
        }
    };

    if (fileInput.files && fileInput.files[0]) {
        const reader = new FileReader();
        reader.onload = (event) => handleData(event.target.result);
        reader.readAsDataURL(fileInput.files[0]);
    } else {
        handleData(selectedImgSrc);
    }
});