let form = document.getElementById("feedbackForm");

form.onsubmit = async function(event) {
    event.preventDefault();

    let name = form["name"].value;
    let email = form["email"].value;
    let type = form["type"].value;
    let message = form["message"].value;

    let status = document.getElementById("formStatus");

    status.textContent = "Надсилання...";

    try {
        let response = await fetch(form.action, {
            method: "POST",
            body: new FormData(form),
            headers: {
                "Accept": "application/json"
            }
        });

        if (response.ok) {
            let reviews = document.getElementById("reviews");

            let empty = reviews.querySelector("p");
            if (empty) {
                reviews.innerHTML = "";
            }

            let card = document.createElement("div");
            card.className = "review-card";

            let author = document.createElement("h3");
            author.textContent = name;

            let category = document.createElement("p");
            category.textContent = "Тип: " + type;

            let text = document.createElement("p");
            text.textContent = message;

            card.appendChild(author);
            card.appendChild(category);
            card.appendChild(text);

            reviews.prepend(card);

            status.textContent = "Дякуємо! Повідомлення надіслано!";

            form.reset();

        } else {
            status.textContent = "Помилка надсилання!";
        }

    } catch (error) {
        status.textContent = "Помилка з'єднання!";
    }
};
