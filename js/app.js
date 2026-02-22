function renderMenu(type) {
    const menu = MenuData[type];
    const grid = document.getElementById('menu-grid');

    if (!grid) return;

    const filterSelect = document.getElementById('category-filter');

    function displayItems(category = 'all') {
        const filteredItems = category === 'all'
            ? menu
            : menu.filter(item => item.category === category);

        grid.innerHTML = filteredItems.map(item => `
            <div class="glass-card rounded-2xl overflow-hidden group">
                <div class="h-32 sm:h-40 md:h-48 flex items-center justify-center bg-gradient-to-br from-white/10 to-white/5 relative overflow-hidden">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                    <span class="text-5xl sm:text-6xl md:text-7xl group-hover:scale-125 transition-transform duration-500 relative z-10 filter drop-shadow-lg">${item.emoji}</span>
                    <div class="absolute inset-0 bg-gradient-to-r from-coffee-500/0 via-coffee-500/10 to-coffee-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -translate-x-full group-hover:translate-x-full" style="animation: shimmer 2s linear infinite;"></div>
                </div>
                <div class="p-3 sm:p-4 md:p-6">
                    <div class="flex justify-between items-start mb-2">
                        <h3 class="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-[var(--text-primary)] flex-1">${item.name}</h3>
                        <span class="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-coffee-400 ml-2 flex-shrink-0">$${item.price.toFixed(2)}</span>
                    </div>
                    <p class="text-[var(--text-secondary)] text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2">${item.description}</p>
                    <button
                        onclick="Notes.addItem(${JSON.stringify(item).replace(/"/g, '&quot;')})"
                        class="glass-btn w-full py-2 sm:py-3 px-3 sm:px-4 rounded-xl text-[var(--text-primary)] text-xs sm:text-sm md:text-base font-semibold flex items-center justify-center gap-1 sm:gap-2"
                    >
                        <span class=\"hidden sm:inline\">افزودن به یادداشت</span>
                        <span class=\"sm:hidden\">افزودن</span>
                        <span>📝</span>
                    </button>
                </div>
            </div>
        `).join('');
    }

    displayItems();

    if (filterSelect) {
        filterSelect.addEventListener('change', (e) => {
            displayItems(e.target.value);
        });
    }

    window.filterCategory = function(category) {
        displayItems(category);
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.category === category);
        });
    };
}

function renderNotes() {
    const notesContent = document.getElementById('notes-content');
    const items = Notes.getItems();

    if (items.length === 0) {
        notesContent.innerHTML = `
                <div class="glass rounded-3xl p-6 sm:p-8 md:p-12 text-center">
                <div class="relative block md:inline-block mb-4 sm:mb-6 mx-auto">
                    <span class="text-6xl sm:text-7xl block animate-pulse">📝</span>
                </div>
                <h2 class="text-xl sm:text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-2 sm:mb-3">یادداشت‌های شما خالی است</h2>
                <p class="text-[var(--text-secondary)] text-sm sm:text-base md:text-lg mb-6 sm:mb-8">موارد را از منوی ما به یادداشت‌ها اضافه کنید!</p>
                <a href="index.html" class="glass-btn inline-block py-3 sm:py-4 px-6 sm:px-8 rounded-2xl text-[var(--text-primary)] font-semibold text-sm sm:text-base md:text-lg">
                    مشاهده منو
                </a>
            </div>
        `;
        return;
    }

    notesContent.innerHTML = `
        <div>
            <h2 class="text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-4">یادداشت‌های شما</h2>
            <div class="glass rounded-2xl overflow-hidden">
                ${items.map(item => `
                    <div class="note-item flex items-start sm:items-center gap-3 sm:gap-4 p-3 sm:p-4 border-b border-white/10 last:border-b-0">
                        <div class="text-3xl sm:text-4xl filter drop-shadow-lg flex-shrink-0">${item.emoji}</div>
                        <div class="flex-1 min-w-0">
                            <h3 class="font-semibold text-[var(--text-primary)] text-sm sm:text-base md:text-lg">${item.name}</h3>
                            <p class="text-[var(--text-secondary)] text-xs sm:text-sm line-clamp-2">${item.description}</p>
                            <p class="text-coffee-400 font-semibold mt-1 text-xs sm:text-sm">$${item.price.toFixed(2)}</p>
                        </div>
                        <button
                            onclick="Notes.removeItem(${item.noteId}); renderNotes();"
                            class="glass-btn w-8 sm:w-10 h-8 sm:h-10 bg-red-500/30 hover:bg-red-500/50 rounded-full flex items-center justify-center text-white transition flex-shrink-0 text-sm sm:text-base"
                        >🗑️</button>
                    </div>
                `).join('')}
            </div>
            <button
                onclick="Notes.clear(); renderNotes();"
                class="glass-btn w-full mt-6 bg-red-500/30 hover:bg-red-500/50 text-white py-2 sm:py-3 rounded-xl transition font-semibold text-sm sm:text-base"
            >
                حذف همه یادداشت‌ها
            </button>
        </div>
    `;
}
