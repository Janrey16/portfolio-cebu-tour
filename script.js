
/* ---------- Navigation & Menu ---------- */
// Note: Menu button functionality is now handled by nav.js
// This code is kept as a fallback for pages that might load navigation statically
function initMenuButtonFallback() {
    const menuBtn = document.querySelector(".menu-btn");
    const nav = document.querySelector("nav");

    if (menuBtn && nav && !menuBtn.hasAttribute('data-initialized')) {
        menuBtn.setAttribute('data-initialized', 'true');
        menuBtn.addEventListener("click", () => {
            nav.classList.toggle("active");
            menuBtn.classList.toggle("open");
        });

        document.querySelectorAll('nav a').forEach(link => {
            link.addEventListener("click", function(e) {
                // navigate between pages normally (links point to other html files)
                nav.classList.remove("active");
                menuBtn.classList.remove("open");
            });
        });
    }
}

// Try to initialize after a short delay to allow nav.js to load first
setTimeout(initMenuButtonFallback, 100);

/* Buttons used on separate pages */
const addPhotoBtn = document.getElementById("add-photo-btn");

const backgrounds = [
    "img/cebu.jpg",
    "img/bohol.jpg"
];

/* Embedded images: if these files exist in the `img/` folder, the script will fetch
   them at runtime, convert to data URLs and add them to the gallery (localStorage).
   Drop the image file `img/sikatuna.jpg` into the project and it will be embedded
   automatically with the provided title/description. */
const embeddedImages = [
    {
        path: "imggallery/imgmactanairportarrival.jpg",
        title: "Maayong Pag-abot sa Cebu",
        desc: "Group arrival photo at the Mactan-Cebu International Airport."
    },
    {
        path: "imggallery/imgvistahotel.jpeg",
        title: "Vista Hotel Lobby",
        desc: "Group shot in front of a towering Christmas tree inside the hotel."
    },
    {
        path: "imggallery/imgbaihotel.jpg",
        title: "BAI Hotel Visit",
        desc: "Exploring the modern interiors of Bai Hotel for industry exposure."
    },
    {
        path: "imggallery/imgcituschool.jpeg",
        title: "ICT Academy Session",
        desc: "Learning visit with the host school's faculty and students."
    },
    {
        path: "imggallery/imgworkshopravenit.jpg",
        title: "Raven IT Workshop",
        desc: "Hands-on IT workshop session with industry mentors."
    },
    {
        path: "imggallery/imgdonationdrive.jpg",
        title: "Donation Drive Stop",
        desc: "Dropping by the \"Public Office is a Public Trust\" building for outreach."
    },
    {
        path: "imggallery/imgUA UNGART.jpeg",
        title: "Ung Art",
        desc: "Fun pose at the artsy Ung Art installation in Cebu."
    },
    {
        path: "imggallery/imglapulapushrine.jpg",
        title: "Lapu-Lapu Shrine",
        desc: "Commemorative photo at the Lapu-Lapu monument in Mactan."
    },
    {
        path: "imggallery/imgmactanshrine.jpg",
        title: "Mactan Shrine Grounds",
        desc: "Exploring the wider grounds of the Mactan Shrine complex."
    },
    {
        path: "imggallery/imgBasilicaDelSantoNiño.jpg",
        title: "Basilica del Santo Niño",
        desc: "Group photo outside the Basilica Minore del Santo Niño in Cebu."
    },
    {
        path: "imggallery/imgmagellancrus.jpg",
        title: "Magellan's Cross Pavilion",
        desc: "Visiting the iconic Magellan's Cross shrine near the basilica."
    },
    {
        path: "imggallery/imgPariancebu.jpeg",
        title: "Parian Heritage Site",
        desc: "Touring the heritage district around the Parian monument."
    },
    {
        path: "imggallery/imgPariancebu1.jpeg",
        title: "Heritage of Cebu",
        desc: "Another angle with the group at the Parian Heritage site."
    },
    {
        path: "imggallery/imgboholarrival.jpeg",
        title: "Behold Bohol",
        desc: "Colorful sunset sky welcoming the team to Bohol at the port."
    },
    {
        path: "imggallery/imgsimbahanbaclayon.jpeg",
        title: "Baclayon Church Exterior",
        desc: "Historic Baclayon Church facade during the countryside tour."
    },
    {
        path: "imggallery/imgsimbahanbaclayon1.jpeg",
        title: "Inside Baclayon Church",
        desc: "Interior details of one of the oldest churches in the Philippines."
    },
    {
        path: "imggallery/imgmanmadeforest.jpeg",
        title: "Bohol Man-Made Forest",
        desc: "Roadside photo under the towering mahogany canopy."
    },
    {
        path: "imggallery/imgtarsier1.jpeg",
        title: "Tarsier Encounter",
        desc: "Meeting one of the tiny Philippine tarsiers up close."
    },
    {
        path: "imggallery/imgtarsier2.jpeg",
        title: "Sleepy Tarsier",
        desc: "Another shy tarsier resting beneath the leaves."
    },
    {
        path: "imggallery/imgchocolatehills.jpeg",
        title: "Chocolate Hills View Deck",
        desc: "Smiling with the famous Chocolate Hills in the background."
    },
    {
        path: "imggallery/imgchocohills.jpeg",
        title: "Chocolate Hills Squad",
        desc: "Big group photo with the \"I ♥ Chocolate Hills\" marker."
    },
    {
        path: "imggallery/imglobocriver.jpeg",
        title: "I Love Loboc",
        desc: "Thank-you signage after the Loboc River cruise experience."
    },
    {
        path: "imggallery/imgSikatunasMirrorofTheWorld.jpeg",
        title: "Sikatuna's Mirror of The World",
        desc: "Relaxing beside the Statue of Liberty replica inside Sikatuna's Mirror of the World park."
    },
    {
        path: "imggallery/imgSikatunasMirrorofTheWorld1.jpeg",
        title: "Liberty Replica Moment",
        desc: "Arms wide open to match the statue at Sikatuna's scenic attraction."
    }
];

function embedEmbeddedImages(progressCb){
    return new Promise((resolve, reject) => {
        if(!Array.isArray(embeddedImages) || embeddedImages.length === 0) return resolve(photos.length);

        const total = embeddedImages.length;
        let processed = 0;

        const tasks = embeddedImages.map((item, index) => {
            return new Promise(res => {
                // if a photo with same title exists, skip and report progress
                if(photos.find(p => p.title === item.title)){
                    processed++;
                    try{ progressCb?.(processed, total); }catch(e){}
                    return res(false);
                }

                // Create image element to preload
                const img = new Image();
                img.onload = () => {
                    // Convert image to data URL
                    const canvas = document.createElement('canvas');
                    canvas.width = img.width;
                    canvas.height = img.height;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0);
                    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
                    
                    const obj = { 
                        id: Date.now() + index, 
                        data: dataUrl, 
                        title: item.title, 
                        desc: item.desc 
                    };
                    photos.push(obj);
                    savePhotos();
                    processed++;
                    try{ progressCb?.(processed, total); }catch(e){}
                    return res(true);
                };
                img.onerror = () => {
                    // Fallback to fetch if image load fails
                    fetch(item.path).then(resp => {
                        if(!resp.ok) return null;
                        return resp.blob();
                    }).then(blob => {
                        if(!blob) {
                            processed++;
                            try{ progressCb?.(processed, total); }catch(e){}
                            return res(false);
                        }
                        const reader = new FileReader();
                        reader.onload = () => {
                            const dataUrl = reader.result;
                            const obj = { id: Date.now() + index, data: dataUrl, title: item.title, desc: item.desc };
                            photos.push(obj);
                            savePhotos();
                            processed++;
                            try{ progressCb?.(processed, total); }catch(e){}
                            return res(true);
                        };
                        reader.onerror = () => {
                            processed++;
                            try{ progressCb?.(processed, total); }catch(e){}
                            return res(false);
                        };
                        reader.readAsDataURL(blob);
                    }).catch(() => {
                        processed++;
                        try{ progressCb?.(processed, total); }catch(e){}
                        return res(false);
                    });
                };
                img.src = item.path;
            });
        });

        Promise.all(tasks).then(() => {
            renderGallery();
            resolve(photos.length);
        }).catch(err => {
            renderGallery();
            reject(err);
        });
    });
}

let bgIndex = 0;

function switchBackground() {
    const home = document.querySelector(".home");
    bgIndex = (bgIndex + 1) % backgrounds.length;
    home.style.backgroundImage = `url(${backgrounds[bgIndex]})`;
}


setInterval(switchBackground, 7000);


function revealSections() {
    const reveals = document.querySelectorAll(".reveal");

    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const revealTop = reveals[i].getBoundingClientRect().top;
        const revealPoint = 150;

        if (revealTop < windowHeight - revealPoint) {
            reveals[i].classList.add("active");
        }
    }
}

// Run on scroll
window.addEventListener("scroll", revealSections);

// Run on page load to show content that's already in view
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', revealSections);
} else {
    revealSections();
}


function showMessage() {
    alert("Thank you for visiting my portfolio!");
}

document.querySelector("#contact-btn")?.addEventListener("click", showMessage);

/* ---------- Gallery / Portfolio JS ---------- */
const GALLERY_KEY = 'portfolio_photos_v1';
let photos = [];
let editId = null;
let currentPage = 1;
const PAGE_SIZE = 9;

const photoModal = document.getElementById('photo-modal');
const modalClose = document.getElementById('modal-close');
const modalCancel = document.getElementById('modal-cancel');
const photoForm = document.getElementById('photo-form');
const photoFile = document.getElementById('photo-file');
const photoTitle = document.getElementById('photo-title');
const photoDesc = document.getElementById('photo-desc');
const galleryContainer = document.getElementById('galleryContainer');

const viewModal = document.getElementById('view-modal');
const viewClose = document.getElementById('view-close');
const viewImage = document.getElementById('view-image');
const viewTitle = document.getElementById('view-title');
const viewDesc = document.getElementById('view-desc');
const galleryPagination = document.getElementById('galleryPagination');

function loadPhotos(){
    try{
        const raw = localStorage.getItem(GALLERY_KEY);
        if (raw) {
            // Try to load any saved photos from localStorage
            const parsed = JSON.parse(raw) || [];
            if (Array.isArray(parsed) && parsed.length > 0) {
                photos = parsed;
                return;
            }
            // If saved data is empty, fall through and try to load from embedded images
        }

        if (galleryContainer) {
            // First time loading or empty saved data:
            // read the initial static cards from gallery.html (if any exist)
            const cards = Array.from(galleryContainer.querySelectorAll('.photo-card'));
            if (cards.length > 0) {
                photos = cards.map(card => {
                    const img = card.querySelector('img');
                    const titleEl = card.querySelector('h4');
                    const descEl = card.querySelector('p');
                    return {
                        id: img?.dataset.id || String(Date.now() + Math.random()),
                        data: img?.getAttribute('src') || '',
                        title: titleEl ? titleEl.textContent : '',
                        desc: descEl ? descEl.textContent : ''
                    };
                });
                savePhotos();
            } else {
                // No cards in HTML - if we're on gallery page, load embedded images immediately
                if (galleryContainer && embeddedImages && embeddedImages.length > 0) {
                    // Load embedded images directly using their paths for immediate display
                    photos = embeddedImages.map((item, index) => ({
                        id: `embedded-${index}-${Date.now()}`,
                        data: item.path, // Use file path directly for immediate display
                        title: item.title,
                        desc: item.desc
                    }));
                    savePhotos();
                } else {
                    photos = [];
                }
            }
        } else {
            photos = [];
        }
    }catch(e){
        console.error('Error loading photos:', e);
        // If anything goes wrong, try to load embedded images as fallback
        if (embeddedImages && embeddedImages.length > 0) {
            photos = embeddedImages.map((item, index) => ({
                id: `embedded-${index}-${Date.now()}`,
                data: item.path,
                title: item.title,
                desc: item.desc
            }));
            savePhotos();
        } else {
            photos = [];
        }
    }
}

function savePhotos(){
    localStorage.setItem(GALLERY_KEY, JSON.stringify(photos));
}

function renderGallery(){
    if(!galleryContainer) return;
    galleryContainer.innerHTML = '';

    const ordered = photos.slice().reverse();
    const totalPages = Math.max(1, Math.ceil(ordered.length / PAGE_SIZE));
    if(currentPage > totalPages) currentPage = totalPages;

    const start = (currentPage - 1) * PAGE_SIZE;
    const pageItems = ordered.slice(start, start + PAGE_SIZE);

    if(pageItems.length === 0){
        galleryContainer.innerHTML = '<p style="color:#cfcfcf; text-align: center; padding: 2rem;">Loading photos...</p>';
        renderPagination(totalPages);
        return;
    }

    pageItems.forEach(p => {
        const card = document.createElement('div');
        card.className = 'photo-card';
        card.innerHTML = `
            <img src="${p.data}" alt="${escapeHtml(p.title)}" data-id="${p.id}" loading="lazy" />
            <div class="photo-meta">
                <h4>${escapeHtml(p.title)}</h4>
                <p>${escapeHtml(p.desc || '')}</p>
            </div>
        `;
        const img = card.querySelector('img');
        
        // Add error handling for images that fail to load
        img.addEventListener('error', function() {
            console.warn('Failed to load image:', p.data);
            this.style.display = 'none';
            const errorMsg = card.querySelector('.photo-meta');
            if (errorMsg) {
                errorMsg.innerHTML = `<h4>${escapeHtml(p.title)}</h4><p style="color:#ff6b6b;">Image could not be loaded</p>`;
            }
        });
        
        img.addEventListener('click', () => openViewModal(p.id));
        galleryContainer.appendChild(card);
    });

    renderPagination(totalPages);
}

function renderPagination(totalPages){
    if(!galleryPagination) return;
    if(totalPages <= 1){
        galleryPagination.innerHTML = '';
        galleryPagination.style.display = 'none';
        return;
    }

    galleryPagination.style.display = 'flex';
    galleryPagination.innerHTML = '';

    const prevBtn = document.createElement('button');
    prevBtn.textContent = 'Prev';
    prevBtn.className = 'page-btn';
    prevBtn.disabled = currentPage === 1;
    prevBtn.addEventListener('click', () => {
        currentPage = Math.max(1, currentPage - 1);
        renderGallery();
    });

    const indicator = document.createElement('span');
    indicator.className = 'page-indicator';
    indicator.textContent = `Page ${currentPage} of ${totalPages}`;

    const nextBtn = document.createElement('button');
    nextBtn.textContent = 'Next';
    nextBtn.className = 'page-btn';
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.addEventListener('click', () => {
        currentPage = Math.min(totalPages, currentPage + 1);
        renderGallery();
    });

    galleryPagination.appendChild(prevBtn);
    galleryPagination.appendChild(indicator);
    galleryPagination.appendChild(nextBtn);
}

function escapeHtml(str){
    if(!str) return '';
    return String(str).replace(/[&<>\"']/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',"'":"&#39;"})[s]);
}

function openModal(){
    editId = null;
    if(photoForm) photoForm.reset();
    document.getElementById('modal-title').textContent = 'Add Photo';
    photoModal?.classList.add('open');
}

function closeModal(){
    photoModal?.classList.remove('open');
}

function openViewModal(id){
    const p = photos.find(x => x.id === id);
    if(!p) return;
    viewImage.src = p.data;
    viewTitle.textContent = p.title;
    viewDesc.textContent = p.desc || '';
    viewModal?.classList.add('open');
}

function closeViewModal(){
    viewModal?.classList.remove('open');
}

function openEdit(id){
    const p = photos.find(x => x.id === id);
    if(!p) return;
    editId = id;
    document.getElementById('modal-title').textContent = 'Edit Photo';
    photoTitle.value = p.title;
    photoDesc.value = p.desc || '';
    photoModal?.classList.add('open');
    viewModal?.classList.remove('open');
}

function deletePhoto(id){
    photos = photos.filter(p => p.id !== id);
    savePhotos();
    renderGallery();
}

photoForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const file = photoFile.files[0];
    const title = (photoTitle.value || '').trim();
    const desc = (photoDesc.value || '').trim();

    if(editId){
        const idx = photos.findIndex(p => p.id === editId);
        if(idx === -1) return closeModal();
        if(file){
            const reader = new FileReader();
            reader.onload = () => {
                photos[idx].data = reader.result;
                photos[idx].title = title;
                photos[idx].desc = desc;
                savePhotos(); renderGallery(); closeModal();
            };
            reader.readAsDataURL(file);
        } else {
            photos[idx].title = title;
            photos[idx].desc = desc;
            savePhotos(); renderGallery(); closeModal();
        }
        return;
    }

    if(!file) return alert('Please select an image file.');

    const reader = new FileReader();
    reader.onload = () => {
        const obj = { id: Date.now(), data: reader.result, title, desc };
        photos.push(obj);
        savePhotos();
        currentPage = 1;
        renderGallery();
        closeModal();
    };
    reader.readAsDataURL(file);
});

addPhotoBtn?.addEventListener('click', openModal);
const importEmbeddedBtn = document.getElementById('import-embedded-btn');
const importSpinner = document.getElementById('import-spinner');
const importStatus = document.getElementById('import-status');
importEmbeddedBtn?.addEventListener('click', () => {
    const updateProgress = (count, total) => {
        importStatus.textContent = `Importing images... Processed ${count} of ${total} files.`;
    };

    // START: Disable buttons and show spinner
    importEmbeddedBtn.disabled = true;
    addPhotoBtn.disabled = true;
    importSpinner.style.display = 'block';
    importStatus.textContent = 'Import started...';
    importStatus.classList.remove('toast-success', 'toast-error'); // Clear previous toast

    embedEmbeddedImages(updateProgress)
        .then(newCount => {
            // Success: Apply toast class, set text
            importStatus.textContent = `✅ Import finished! Gallery now contains ${newCount} items.`;
            importStatus.classList.add('toast-success');
        })
        .catch(error => {
            // Failure: Apply toast class, set text
            importStatus.textContent = `❌ Import failed. Error: ${error.message}`;
            importStatus.classList.add('toast-error');
        })
        .finally(() => {
            // FINISH: Re-enable buttons, hide spinner, and clear toast style after 3 seconds
            importEmbeddedBtn.disabled = false;
            addPhotoBtn.disabled = false;
            importSpinner.style.display = 'none';
            
            setTimeout(() => {
                importStatus.classList.remove('toast-success', 'toast-error');
                importStatus.textContent = ''; // Clear status text after toast fades
            }, 3000);
        });
});
modalClose?.addEventListener('click', closeModal);
modalCancel?.addEventListener('click', closeModal);
viewClose?.addEventListener('click', closeViewModal);

// Close view modal when clicking outside the image
viewModal?.addEventListener('click', (e) => {
    if (e.target === viewModal) {
        closeViewModal();
    }
});


// Auto-load embedded images on gallery page if no photos exist
function autoLoadEmbeddedImages() {
    // Only auto-load if we're on the gallery page and no photos exist
    if (galleryContainer && photos.length === 0 && embeddedImages.length > 0) {
        // Check if user has already imported (by checking if any embedded image title exists)
        const hasImported = photos.some(p => embeddedImages.some(ei => ei.title === p.title));
        if (!hasImported) {
            // Load images immediately and display them as they load
            embedEmbeddedImages((count, total) => {
                // Re-render as images are loaded so they appear immediately
                renderGallery();
            }).then(() => {
                // Final render after all images are loaded
                loadPhotos();
                renderGallery();
            }).catch(err => {
                console.warn('Auto-load of embedded images failed:', err);
            });
        }
    }
}

// Initialize gallery when DOM is ready
function initGallery() {
    if (!galleryContainer) {
        // If gallery container doesn't exist, we're not on the gallery page
        return;
    }
    
    console.log('Initializing gallery...');
    console.log('Embedded images count:', embeddedImages ? embeddedImages.length : 0);
    
    // Load photos from localStorage or embedded images
    loadPhotos();
    console.log('Photos loaded from storage:', photos.length);
    
    // Check if we need to reload from embeddedImages
    // This ensures images are always displayed, even if localStorage is empty or corrupted
    const shouldReloadFromEmbedded = photos.length === 0 || 
        (embeddedImages && embeddedImages.length > 0 && photos.length < embeddedImages.length);
    
    if (shouldReloadFromEmbedded && embeddedImages && embeddedImages.length > 0) {
        console.log('Loading embedded images...');
        // Load embedded images directly using their paths for immediate display
        photos = embeddedImages.map((item, index) => ({
            id: `embedded-${index}-${Date.now()}`,
            data: item.path,
            title: item.title,
            desc: item.desc
        }));
        savePhotos();
        console.log('Loaded', photos.length, 'photos from embeddedImages');
    }
    
    // Render the gallery
    currentPage = 1;
    renderGallery();
    console.log('Gallery rendered with', photos.length, 'photos');
    
    // If still empty after all attempts, show message
    if (photos.length === 0) {
        galleryContainer.innerHTML = '<p style="color:#cfcfcf; text-align: center; padding: 2rem;">No photos available. Please check that the imggallery folder exists and contains images.</p>';
    }
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGallery);
} else {
    // DOM is already ready
    initGallery();
}

// Also try on window load as backup
window.addEventListener('load', function() {
    if (galleryContainer && photos.length === 0 && embeddedImages && embeddedImages.length > 0) {
        photos = embeddedImages.map((item, index) => ({
            id: `embedded-${index}-${Date.now()}`,
            data: item.path,
            title: item.title,
            desc: item.desc
        }));
        savePhotos();
        renderGallery();
    }
});

