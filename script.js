
const internships = [
    {
        title: "Web Development Intern",
        company: "Tech Solutions",
        location: "Remote",
        category: "Web Development",
        duration: "3 Months",
        stipend: "₹8,000/month"
    },
    {
        title: "Java Developer Intern",
        company: "Code Academy",
        location: "Kolkata",
        category: "Java",
        duration: "2 Months",
        stipend: "₹6,000/month"
    },
    {
        title: "UI/UX Design Intern",
        company: "Creative Studio",
        location: "Delhi",
        category: "Design",
        duration: "3 Months",
        stipend: "₹7,000/month"
    },
    {
        title: "Frontend Developer Intern",
        company: "Digital World",
        location: "Remote",
        category: "Web Development",
        duration: "6 Months",
        stipend: "₹10,000/month"
    },
    {
        title: "Java Programming Intern",
        company: "Smart Tech",
        location: "Delhi",
        category: "Java",
        duration: "3 Months",
        stipend: "₹5,000/month"
    },
    {
        title: "Graphic Design Intern",
        company: "Design Hub",
        location: "Kolkata",
        category: "Design",
        duration: "2 Months",
        stipend: "₹6,000/month"
    }
];

const internshipList = document.getElementById("internshipList");

function displayInternships(list) {
    internshipList.innerHTML = "";

    if (list.length === 0) {
        internshipList.innerHTML = "<p>No internships found.</p>";
        return;
    }

    list.forEach(function(internship) {
        const card = document.createElement("div");
        card.className = "internship-card";

        card.innerHTML = `
            <h3>${internship.title}</h3>
            <p>Company: ${internship.company}</p>
            <p>Location: ${internship.location}</p>
            <p>Category: ${internship.category}</p>
            <p>Duration: ${internship.duration}</p>
            <p>Stipend: ${internship.stipend}</p>
        `;

        const button = document.createElement("button");
        button.textContent = "Apply Now";

        button.addEventListener("click", function() {
            openApplication(internship.title);
        });

        card.appendChild(button);
        internshipList.appendChild(card);
    });
}

function searchInternships() {
    const searchText = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    const location = document.getElementById("locationFilter").value;
    const category = document.getElementById("categoryFilter").value;

    const filtered = internships.filter(function(internship) {
        const matchesSearch =
            internship.title.toLowerCase().includes(searchText) ||
            internship.company.toLowerCase().includes(searchText);

        const matchesLocation =
            location === "" || internship.location === location;

        const matchesCategory =
            category === "" || internship.category === category;

        return matchesSearch && matchesLocation && matchesCategory;
    });

    displayInternships(filtered);
}

function openApplication(title) {
    document.getElementById("applicationModal").style.display = "flex";
    document.getElementById("selectedInternship").value = title;
    document.getElementById("applicationMessage").textContent = "";
}

function closeApplication() {
    document.getElementById("applicationModal").style.display = "none";
}

document.getElementById("applicationForm").addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("applicationMessage").textContent =
        "Your application has been submitted successfully!";

    this.reset();
});

document.getElementById("searchInput")
    .addEventListener("input", searchInternships);

document.getElementById("locationFilter")
    .addEventListener("change", searchInternships);

document.getElementById("categoryFilter")
    .addEventListener("change", searchInternships);

displayInternships(internships);
