document.addEventListener("DOMContentLoaded", function () {
    // 1. Fetch and Inject Header
    const headerPlaceholder = document.getElementById("header-placeholder");
    if (headerPlaceholder) {
        fetch("header.html")
            .then(response => {
                if (!response.ok) throw new Error("Header response was not OK");
                return response.text();
            })
            .then(data => {
                headerPlaceholder.innerHTML = data;
                highlightActiveLink();
            })
            .catch(error => {
                console.error("Error loading header:", error);
            });
    }

    // 2. Fetch and Inject Footer
    const footerPlaceholder = document.getElementById("footer-placeholder");
    if (footerPlaceholder) {
        fetch("footer.html")
            .then(response => {
                if (!response.ok) throw new Error("Footer response was not OK");
                return response.text();
            })
            .then(data => {
                footerPlaceholder.innerHTML = data;
                // Dynamically update the current year
                const yearSpan = document.getElementById("current-year");
                if (yearSpan) {
                    yearSpan.textContent = new Date().getFullYear();
                }
            })
            .catch(error => {
                console.error("Error loading footer:", error);
            });
    }
});

// Helper: Highlights the menu link corresponding to the current page URL filename
function highlightActiveLink() {
    // Get current filename (e.g., "about.html" or default to "index.html" if blank)
    const path = window.location.pathname;
    const page = path.split("/").pop() || "index.html";
    
    // Find all links in main-nav
    const menuItems = document.querySelectorAll(".main-nav ul li a");
    
    menuItems.forEach(item => {
        const itemHref = item.getAttribute("href");
        
        // Remove any existing active classes first
        item.classList.remove("active");
        
        // Check if item's href matches the current page
        if (itemHref === page) {
            item.classList.add("active");
            
            // Go up the DOM tree and add active class to parent lists/dropdowns
            let parentLi = item.closest("li");
            while (parentLi) {
                parentLi.classList.add("active");
                // Find next ancestor li
                const parentUl = parentLi.parentElement;
                if (parentUl && parentUl.classList.contains("sub-menu")) {
                    parentLi = parentUl.closest("li");
                } else {
                    break;
                }
            }
        }
    });
}
