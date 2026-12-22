// Loads profile details from student.json when served via Live Server or GitHub Pages
fetch("student.json")
    .then(response => response.json())
    .then(data => {
        document.getElementById("studentName").textContent = data.name;
        document.getElementById("studentRole").textContent = `${data.degree} | Section ${data.section}`;
        document.getElementById("githubLink").href = data.github;

        const skillsList = document.getElementById("skillsList");
        skillsList.innerHTML = "";
        data.skills.forEach(skill => {
            const li = document.createElement("li");
            li.textContent = skill;
            skillsList.appendChild(li);
        });
    })
    .catch(err => console.log("Note: Open with Live Server or GitHub Pages to fetch student.json.", err));
