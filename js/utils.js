export function aabb(r1, r2) {
    return r1.x < r2.x + r2.w &&
        r1.x + r1.width > r2.x &&
        r1.y < r2.y + r2.h &&
        r1.y + r1.height > r2.y;
}

export function showMessage(messageBox, text, duration = 1000, color = '#d32f2f') {
    messageBox.textContent = text;
    messageBox.style.color = color;
    messageBox.style.display = 'block';
    setTimeout(() => {
        messageBox.style.display = 'none';
    }, duration);
}
