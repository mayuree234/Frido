let couple = true;

function toggleMode(){

    const container = document.getElementById("container");
    const title = document.getElementById("title");
    const desc = document.getElementById("desc");
    const modeText = document.getElementById("modeText");
    const categories = document.getElementById("categories");
    const video = document.getElementById("video");

    if(couple){

        container.classList.remove("couple");
        container.classList.add("single");

        title.innerText = "Be Your Own Bae";

        desc.innerText =
        "Celebrate yourself with comfort and self-love this Valentine season.";

        modeText.innerText = "Single Mode 🖤";

        categories.innerHTML = `
            <div class="tag">Mom</div>
            <div class="tag">Dad</div>
            <div class="tag">BFF</div>
            <div class="tag">Kids</div>
        `;

        video.innerHTML = `
        <source src="https://cdn.shopify.com/videos/c/o/v/452bedba47694a96a7e5684c79a0eeb3.mp4">
        `;

    }else{

        container.classList.remove("single");
        container.classList.add("couple");

        title.innerText =
        "This Valentine's Gift Comfort";

        desc.innerText =
        "Surprise your loved ones with comfort, warmth and happiness this Valentine season.";

        modeText.innerText = "Couple Mode ❤️";

        categories.innerHTML = `
            <div class="tag">Sleep</div>
            <div class="tag">Travel</div>
            <div class="tag">WFH</div>
            <div class="tag">GYM</div>
        `;

        video.innerHTML = `
        <source src="https://cdn.shopify.com/videos/c/o/v/c102dc6ee2be49fc9935403b43e413bb.mp4">
        `;

    }

    video.load();

    couple = !couple;
}