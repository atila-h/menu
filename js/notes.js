const Notes = {
    STORAGE_KEY: 'cafe_notes',

    getItems() {
        const items = localStorage.getItem(this.STORAGE_KEY);
        return items ? JSON.parse(items) : [];
    },

    saveItems(items) {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(items));
    },

    addItem(item) {
        const items = this.getItems();
        // Add with a unique timestamp-based ID to allow duplicates
        const noteItem = {
            ...item,
            noteId: Date.now() + Math.random()
        };
        items.push(noteItem);
        this.saveItems(items);
        this.updateNotesCount();
    },

    removeItem(noteId) {
        const items = this.getItems().filter(i => i.noteId !== noteId);
        this.saveItems(items);
        this.updateNotesCount();
    },

    getCount() {
        const items = this.getItems();
        return items.length;
    },

    updateNotesCount() {
        const countElement = document.getElementById('notes-count');
        if (countElement) {
            countElement.textContent = this.getCount();
        }
    },

    clear() {
        localStorage.removeItem(this.STORAGE_KEY);
        this.updateNotesCount();
    }
};
