

document.addEventListener("DOMContentLoaded", function () {

    // Login functionality
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value;

            // Temporary demo credentials
            if (
                email === "admin@invoicetwin.com" &&
                password === "Admin123"
            ) {

                window.location.href = "dashboard.html";

            } else {

                alert("Invalid email or password. Please try again.");

            }

        });
    }

});



// Forgot password

document.getElementById("forgotPassword")
    .addEventListener("click", function (event) {

        event.preventDefault();

        alert("Password recovery will be available soon.");

    });



document.addEventListener("DOMContentLoaded", function () {

    // Dashboard Chart
    const chartElement =
        document.getElementById("invoiceChart");

    if (chartElement && typeof Chart !== "undefined") {

        new Chart(chartElement, {
            type: "bar",

            data: {
                labels: [
                    "Jan", "Feb", "Mar", "Apr",
                    "May", "Jun", "Jul", "Aug",
                    "Sep", "Oct", "Nov", "Dec"
                ],

                datasets: [{
                    label: "Invoices",
                    data: [
                        15, 22, 18, 30, 25, 35,
                        28, 40, 32, 45, 38, 50
                    ],

                    backgroundColor: "#2563EB",
                    borderRadius: 5
                }]
            },

            options: {
                responsive: true,

                plugins: {
                    legend: {
                        display: false
                    }
                },

                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: "#F0F2F5"
                        }
                    },

                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }


    // Document Upload
    const uploadFields = [
        {
            input: "invoiceFile",
            details: "invoiceDetails"
        },
        {
            input: "poFile",
            details: "poDetails"
        },
        {
            input: "grnFile",
            details: "grnDetails"
        }
    ];

    const maxSize = 10 * 1024 * 1024;

    uploadFields.forEach(function (field) {

        const input = document.getElementById(field.input);
        const details = document.getElementById(field.details);

        if (!input || !details) return;

        input.addEventListener("change", function () {

            const file = input.files[0];

            if (!file) {
                details.textContent = "No file selected";
                return;
            }

            if (file.size > maxSize) {
                alert("File size must not exceed 10 MB.");
                input.value = "";
                details.textContent = "No file selected";
                return;
            }

            details.textContent =
                file.name + " (" +
                (file.size / (1024 * 1024)).toFixed(2) +
                " MB)";

        });
    });


    // Upload button
    const uploadButton =
        document.getElementById("uploadButton");

    if (uploadButton) {

        uploadButton.addEventListener("click", function () {

            const invoice =
                document.getElementById("invoiceFile").files[0];

            const po =
                document.getElementById("poFile").files[0];

            const grn =
                document.getElementById("grnFile").files[0];

            const message =
                document.getElementById("uploadMessage");

            if (!invoice || !po || !grn) {

                message.style.color = "#DC4444";
                message.textContent =
                    "Please select all three required documents.";

                return;
            }

            message.style.color = "#16875B";
            message.textContent =
                "All documents selected successfully. " +
                "Backend upload integration is pending.";

        });
    }

});
