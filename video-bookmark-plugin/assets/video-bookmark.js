document.addEventListener('DOMContentLoaded', function(){
    const video = document.getElementById('vb-video');
    const addBtn = document.getElementById('addBookmark');
    const list = document.getElementById('bookmarkList');

    if(!video || !addBtn || !list) return;

    let bookmarks = JSON.parse(localStorage.getItem('videoBookmarks') || '[]');

    // Load saved bookmarks
    bookmarks.forEach((time, index) => addBookmarkToList(time, index));

    addBtn.addEventListener('click', () => {
        const time = video.currentTime;
        bookmarks.push(time);
        localStorage.setItem('videoBookmarks', JSON.stringify(bookmarks));
        addBookmarkToList(time, bookmarks.length - 1);
    });

    function addBookmarkToList(time, index){
        const li = document.createElement('li');

        // Bookmark link
        const span = document.createElement('span');
        span.textContent = `Bookmark at ${formatTime(time)}`;
        span.style.cursor = 'pointer';
        span.addEventListener('click', ()=> video.currentTime = time);

        // Delete button
        const del = document.createElement('button');
        del.textContent = 'Delete';
        del.className = 'vb-delete';
        del.addEventListener('click', () => {
            bookmarks.splice(index, 1);
            localStorage.setItem('videoBookmarks', JSON.stringify(bookmarks));
            li.remove();
        });

        li.appendChild(span);
        li.appendChild(del);
        list.appendChild(li);
    }

    function formatTime(seconds){
        const m = Math.floor(seconds / 60);
        const s = Math.floor(seconds % 60);
        return `${m}:${s < 10 ? '0'+s : s}`;
    }
});
