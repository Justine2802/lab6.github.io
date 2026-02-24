fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(data => {
        const tableBody = document.querySelector("#productTable tbody");

        data.forEach(product => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${product.id}</td>
                <td>${product.title}</td>
                <td>${product.category}</td>
                <td>${product.price}</td>
                <td><img src="${product.image}" alt="${product.title}" class="table-img"></td>
            `;

            row.addEventListener("click", () => {
                showModal(product);
            });

            tableBody.appendChild(row);
        });
    })
    .catch(error => console.error("Error fetching data:", error));

function showModal(product) {
    const modal = document.getElementById("productModal");
    const modalDetails = document.getElementById("modalDetails");

    modalDetails.innerHTML = `
        <h2>${product.title}</h2>
        <img src="${product.image}" alt="${product.title}">
        <p><strong>Category:</strong> ${product.category}</p>
        <p><strong>Description:</strong> ${product.description}</p>
        <p><strong>Price:</strong> $${product.price}</p>
        <p class="rating"><strong>Rating:</strong> ${product.rating.rate}  (${product.rating.count} reviews)</p>
    `;

    modal.style.display = "block";
}
document.querySelector(".close").addEventListener("click", () => {
    document.getElementById("productModal").style.display = "none";
});

window.onclick = function(event) {
    const modal = document.getElementById("productModal");
    if (event.target === modal) {
        modal.style.display = "none";
    }
}