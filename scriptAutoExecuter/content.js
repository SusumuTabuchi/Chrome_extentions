console.log("Script Auto Executer begin.\nPush Escape to copy id.\nPush Shift to copy thumbnail URL.");

var a = document.querySelectorAll(".gallery_item"); a?.forEach(div => {if(div.dataset["languages"] != 2){div.remove()}});
var a = document.querySelectorAll("img.filtered"); a?.forEach(img => {img.classList.remove("filtered")});
document.querySelector("body > div.main_cnt > div > div.reader_wrap > div > div > div.filtered_reader.preloader.rd_fimg")?.classList.remove("filtered_reader");
document.addEventListener("keydown", function(e){
    if(e.key === "ArrowLeft"){
        document.querySelector("body > div.main_cnt > div > ul > li:first-child > a")?.click();
    }
    if(e.key === "ArrowRight"){
        document.querySelector("body > div.main_cnt > div > ul > li:last-child > a")?.click();
    }
    if(e.key === "Escape"){
        alert("Copied ID!!");
        setTimeout(() => navigator.clipboard.writeText(location.href.split("/")[4]), 500);
    }
    if(e.key === "Shift"){
        alert("Copied Thumbnail URL!!");
        const tab = '\t';
        const thumbnail = document.querySelector("body > div.main_cnt > div > div.gallery_top > div.cover > a > img").src;
        let title = document.querySelector("body > div.main_cnt > div > div.gallery_top > div.info > h2").textContent;
        if(!title){ title = document.querySelector("body > div.main_cnt > div > div.gallery_top > div.info > h1").textContent;}
        setTimeout(() => navigator.clipboard.writeText(thumbnail + tab + tab + tab + title), 500);
    }
});
