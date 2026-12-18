
// Load community data from data.json
let problems = [];

async function loadProblems() {
    try {
        const response = await fetch("data.json");

        if (!response.ok) {
            throw new Error("Unable to load data");
        }

        problems = await response.json();

        // Load newly submitted problems from localStorage
        const savedProblems = JSON.parse(
            localStorage.getItem("newProblems") || "[]"
        );

        problems = [...problems, ...savedProblems];

        displayProblems(problems);

    } catch (error) {
        document.getElementById("problemList").textContent =
            "Unable to load community data. Please check data.json.";
    }
}

// Display community problems
function displayProblems(data) {
    const problemList = document.getElementById("problemList");

    problemList.innerHTML = "";

    if (data.length === 0) {
        problemList.textContent = "No problems found.";
        return;
    }

    data.forEach((item) => {
        const card = document.createElement("div");
        card.className = "problem-card";

        const title = document.createElement("h3");
        title.textContent = item.problem;

        const respondent = document.createElement("p");
        respondent.textContent = "Respondent: " + item.respondent;

        const category = document.createElement("p");
        category.textContent = "Category: " + item.category;

        const location = document.createElement("p");
        location.textContent = "Location: " + item.location;

        const suggestion = document.createElement("p");
        suggestion.textContent = "Suggestion: " + item.suggestion;

        card.append(
            title,
            respondent,
            category,
            location,
            suggestion
        );

        problemList.appendChild(card);
    });
}

// Search community problems
document.getElementById("searchInput").addEventListener("input", filterProblems);

// Filter by category
document.getElementById("categoryFilter").addEventListener("change", filterProblems);

// Sort problems
document.getElementById("sortOrder").addEventListener("change", filterProblems);

// Search, filter and sort function
function filterProblems() {
    const search = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    const category = document.getElementById("categoryFilter").value;

    const sort = document.getElementById("sortOrder").value;

    let filtered = problems.filter((item) => {

        const matchesSearch =
            item.problem.toLowerCase().includes(search) ||
            item.location.toLowerCase().includes(search) ||
            item.suggestion.toLowerCase().includes(search) ||
            item.category.toLowerCase().includes(search);

        const matchesCategory =
            category === "" || item.category === category;

        return matchesSearch && matchesCategory;
    });

    if (sort === "ascending") {
        filtered.sort((a, b) => a.id - b.id);
    } else if (sort === "descending") {
        filtered.sort((a, b) => b.id - a.id);
    }

    displayProblems(filtered);
}

// Submit a new community problem
document.getElementById("problemForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const savedProblems = JSON.parse(
        localStorage.getItem("newProblems") || "[]"
    );

    const newProblem = {
        id: Math.max(0, ...problems.map(item => item.id)) + 1,
        respondent: document.getElementById("respondent").value,
        location: document.getElementById("location").value,
        problem: document.getElementById("problem").value,
        category: document.getElementById("category").value,
        suggestion: document.getElementById("suggestion").value,
        date: new Date().toISOString().split("T")[0]
    };

    savedProblems.push(newProblem);

    localStorage.setItem(
        "newProblems",
        JSON.stringify(savedProblems)
    );

    problems.push(newProblem);

    displayProblems(problems);

    alert("Community problem submitted successfully!");

    document.getElementById("problemForm").reset();
});

// Load data when website opens
loadProblems();
