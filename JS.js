// AI generated
document.addEventListener("DOMContentLoaded", function () {

    
    document.getElementById("toggleAbout").addEventListener("click", function () {
        let more = document.getElementById("moreAbout");

        if (more.style.display === "none" || more.style.display === "") {
            more.style.display = "block";
            this.textContent = "View Less";
        } else {
            more.style.display = "none";
            this.textContent = "View More";
        }
    });

    
    document.getElementById("LoadProjects").addEventListener("click", function () {

        let projects = [
    {
        name: "Python Water Bill",
        image: "WaterBill.png"
    },
    {
        name: "Simple Calculator App",
        image: "Calc.png"
    },
    {
        name: "Java Cashiering System",
        image: "JavaC.png"
    }
];

        let list = document.getElementById("Project");

        
        if (list.children.length > 0) return;

        projects.forEach(function (proj) {

            let li = document.createElement("li");

            
            let title = document.createElement("p");
            title.textContent = proj.name;

            
            let img = document.createElement("img");
            img.src = proj.image;
            

            li.appendChild(title);
            li.appendChild(img);

            list.appendChild(li);
        });

        this.textContent = "Projects Loaded";
    });

});



$(document).ready(function () {

    $("#contactForm").on("submit", function (e) {
        e.preventDefault(); 
        $("#formMsg").text("Message sent!").addClass("highlight");
    });

});

 $("#darkModeToggle").on("click", function () {
        $("body").toggleClass("dark-mode");

        if ($("body").hasClass("dark-mode")) {
            $(this).text("Light Mode");
        } else {
            $(this).text("Dark Mode");
        }
    });

