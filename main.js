const generateMemeBtn = document.querySelector(".meme-generator .meme-generator-btn");
const memeImg = document.querySelector(".meme-generator img");
const memeTitle = document.querySelector(".meme-generator .meme-title")
const memeAuthor = document.querySelector(".meme-generator .meme-author")

const updateDetails = (url, title, author) => {
    memeImg.setAttribute("src", url);
    memeTitle.innerHTML = title;
    memeAuthor.innerHTML = `Meme by: ${author}`;
}

const generateMeme = () => {
    fetch("https://meme-api.com/gimme/wholesomememes")
        .then((response) => response.json())
        .then((data) => {
            updateDetails(data.url, data.title, data.author)
        });
};

generateMemeBtn.addEventListener("click", generateMeme);
const downloadBtn = document.querySelector(".download-meme-btn")

downloadBtn.addEventListener("click", () => {
    const imageUrl = memeImg.getAttribute("src");

    if (!imageUrl) {
        alert("Generate a meme first!");
        return;
    }

    const link = document.createElement("a");
    link.href = imageUrl;
    link.download = "meme.png";
    link.click();
})

