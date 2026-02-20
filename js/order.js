// I made comments throughout the js code for better readability:

document.addEventListener("DOMContentLoaded", () => {
    const qtyInputs = document.querySelectorAll(".qty");
    const form = document.getElementById("order-form");
    const messageBox = document.getElementById("form-messages");

    const subtotalEl = document.getElementById("subtotal");
    const taxEl = document.getElementById("tax");
    const grandTotalEl = document.getElementById("grand-total");

    // Functions:
    function calculateTotals() {
        let subtotal = 0;

        document.querySelectorAll("#order-table tbody tr").forEach((row) => {
            const price = parseFloat(row.querySelector(".price").textContent);
            const qtyInput = row.querySelector(".qty");
            let qty = parseInt(qtyInput.value) || 0;

            // Prevents negative quantities
            if (qty < 0) {
                qty = 0;
                qtyInput.value = 0;
            }

            const lineTotal = price * qty;
            subtotal += lineTotal;
            row.querySelector(".line-total").textContent = `$${lineTotal.toFixed(2)}`;
        });

        const tax = subtotal * 0.08;
        const grandTotal = subtotal + tax;

        subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
        taxEl.textContent = `$${tax.toFixed(2)}`;
        grandTotalEl.textContent = `$${grandTotal.toFixed(2)}`;
    }

    // Event Listeners:
    // Auto-calculate totals anytime quantity changes
    qtyInputs.forEach((input) => {
        input.addEventListener("input", calculateTotals);
    });

    // Form submission
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const requiredFields = [
            "first-name",
            "last-name",
            "email",
            "phone",
            "address",
            "city",
            "country",
            "zip",
            "state",
        ];

        let hasError = false;

        requiredFields.forEach((id) => {
            const field = document.getElementById(id);
            if (!field.value.trim()) {
                field.classList.add("error");
                hasError = true;
            } else {
                field.classList.remove("error");
            }
        });

        const hasQuantity = Array.from(qtyInputs).some(
            (input) => parseInt(input.value) > 0
        );

        // Handle validation errors
        if (hasError || !hasQuantity) {
            messageBox.textContent = hasError
                ? "Please fill in the following fields"
                : "Please select at least one toy Quantity from the options below";
            messageBox.classList.add("show");

            setTimeout(() => {
                window.scrollTo({
                    top: 200,
                });
            }, 400);

            return;
        }

        // Success
        messageBox.classList.remove("show");
        messageBox.textContent = "";
        alert("Thank you for your order from Joy Junction!");

        form.reset();
        calculateTotals(); // reset totals to $0.00
    });

    // This will remove red highlight when user fixes input
    form.addEventListener("input", (e) => {
        if (e.target.classList.contains("error") && e.target.value.trim()) {
            e.target.classList.remove("error");
        }
    });

    // This resets totals when "Clear Form" is pressed
    form.addEventListener("reset", () => {
        setTimeout(() => {
            document.querySelectorAll(".line-total").forEach((cell) => {
                cell.textContent = "$0.00";
            });
            subtotalEl.textContent = "$0.00";
            taxEl.textContent = "$0.00";
            grandTotalEl.textContent = "$0.00";
            messageBox.classList.remove("show");
            messageBox.textContent = "";
        }, 0);
    });

    // Initialize totals on load
    calculateTotals();
});