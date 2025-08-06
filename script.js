const dropZone = document.getElementById("dropZone");
const fileList = document.getElementById("fileList");

dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropZone.classList.add("hover");
});
dropZone.addEventListener("dragleave", () => {
    dropZone.classList.remove("hover");
    });
    dropZone.addEventListener("drop", (e) => {
        e.preventDefault();
        dropZone.classList.remove("hover");
        const files = Array.from(e.dataTransfer.files);

        files.forEach(file =>{
const li = document.createElement("li");

            li.textContent = file.name;
            fileList.appendChild(li);
            
        });
    });
