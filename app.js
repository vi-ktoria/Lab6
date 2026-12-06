// Доска комментариев: проверка данных и безопасное обновление DOM.
const commentForm = document.querySelector("#commentForm");
const nameInput = document.querySelector("#nameInput");
const commentInput = document.querySelector("#commentInput");
const formMessage = document.querySelector("#formMessage");
const commentList = document.querySelector("#commentList");
const commentCount = document.querySelector("#commentCount");
const emptyMessage = document.querySelector("#emptyMessage");
let comments = [];
let nextId = 1;

function validateComment(name, text) {
    const trimmedName = name.trim();
    const trimmedText = text.trim();
    if (trimmedName.length < 2 || trimmedName.length > 30) return "Имя должно содержать от 2 до 30 символов.";
    if (trimmedText.length < 1 || trimmedText.length > 200) return "Комментарий должен содержать от 1 до 200 символов.";
    return "";
}

commentForm.addEventListener("submit", function (event) {
    event.preventDefault();
    // BREAKPOINT: поставьте breakpoint здесь для проверки формы в DevTools → Sources.
    const name = nameInput.value.trim();
    const text = commentInput.value.trim();
    const error = validateComment(name, text);
    if (error) {
        formMessage.textContent = error;
        return;
    }
    comments.push({ id: nextId++, name: name, text: text });
    formMessage.textContent = "";
    commentForm.reset();
    renderComments();
});

function createCommentElement(comment, number) {
    const article = document.createElement("article");
    article.className = "comment";
    const header = document.createElement("div");
    header.className = "comment-header";
    const author = document.createElement("p");
    author.className = "comment-author";
    author.textContent = comment.name;
    const numberLabel = document.createElement("span");
    numberLabel.className = "comment-number";
    numberLabel.textContent = "Комментарий №" + number;
    header.append(author, numberLabel);
    const text = document.createElement("p");
    text.className = "comment-text";
    text.textContent = comment.text;
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Удалить";
    deleteButton.addEventListener("click", function () { deleteComment(comment.id); });
    article.append(header, text, deleteButton);
    return article;
}

function renderComments() {
    commentList.replaceChildren();
    comments.forEach((comment, index) => commentList.appendChild(createCommentElement(comment, index + 1)));
    commentCount.textContent = comments.length;
    emptyMessage.classList.toggle("hidden", comments.length > 0);
}

function deleteComment(id) {
    comments = comments.filter((comment) => comment.id !== id);
    renderComments();
}
renderComments();
