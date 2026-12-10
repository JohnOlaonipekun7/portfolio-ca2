
document.addEventListener('DOMContentLoaded', function () {

    // Scrollspy navigation
    const scrollSpy = new bootstrap.ScrollSpy(document.body, {
        target: '#mainMenu'
    });

    // Project filtering and search
    const cards = document.querySelectorAll('.project-item');
    const searchBox = document.getElementById('projectSearch');
    const buttons = document.querySelectorAll('[data-filter]');
    const resultCount = document.getElementById('resultCount');

    let category = 'all';

    function updateCards() {

        const query = searchBox.value.trim().toLowerCase();
        let shown = 0;

        cards.forEach(function (card) {

            const matchesCategory = category === 'all' ||
                                    card.dataset.category === category;

            const matchesText = card.dataset.search.includes(query);

            const visible = matchesCategory && matchesText;

            card.classList.toggle('d-none', !visible);

            if (visible) {
                shown++;
            }
        });

        if (shown === 0) {
            resultCount.textContent = 'No matching projects found.';
        } else {
            resultCount.textContent = 'Showing ' + shown +
                                      ' of ' + cards.length + ' projects';
        }

        scrollSpy.refresh();
    }

    // Category buttons
    buttons.forEach(function (button) {

        button.addEventListener('click', function () {

            category = button.dataset.filter;

            buttons.forEach(function (item) {
                item.classList.remove('active', 'btn-primary');
                item.classList.add('btn-outline-primary');
                item.setAttribute('aria-pressed', 'false');
            });

            button.classList.remove('btn-outline-primary');
            button.classList.add('active', 'btn-primary');
            button.setAttribute('aria-pressed', 'true');

            updateCards();
        });

        button.setAttribute('aria-pressed',
            button.dataset.filter === category ? 'true' : 'false');
    });

    // Live search
    searchBox.addEventListener('input', updateCards);

    
    // Display all projects initially
    updateCards();

    // Contact form validation
    const form = document.getElementById('contactForm');

    if (form) {

        form.addEventListener('submit', function (event) {

            event.preventDefault();

            const feedback = document.getElementById('formSuccess');

            feedback.classList.add('d-none');
            form.classList.add('was-validated');

            if (!form.checkValidity()) {

                const firstInvalid = form.querySelector(':invalid');

                if (firstInvalid) {
                    firstInvalid.focus();
                }

                return;
            }

            // Read the visitor's name
            const values = new FormData(form);

            const firstName = String(values.get('fullName'))
                .trim().split(/\s+/)[0];

            // Display personalised feedback
            feedback.textContent = 'Thanks, ' + firstName +
                '! Your message passed validation. No email was sent.';

            feedback.classList.remove('d-none');

            // Reset the form
            form.reset();
            form.classList.remove('was-validated');

            feedback.focus();

            scrollSpy.refresh();

        });

    }

});


// Display a larger project image
function showProjectImage(event) {

    const image = event.currentTarget.querySelector('img');

    document.getElementById('modalProjectImage').src = image.src;

    document.getElementById('modalProjectImage').alt = image.alt;

    document.getElementById('projectImageTitle').textContent = image.alt;

    const projectModal = bootstrap.Modal.getOrCreateInstance(
        document.getElementById('projectImageModal')
    );

    projectModal.show();
}

// Close mobile navigation after selecting a link
document.querySelectorAll('#navbarLinks .nav-link')
    .forEach(function (link) {

        link.addEventListener('click', function () {

            const menu = document.getElementById('navbarLinks');

            if (menu.classList.contains('show')) {

                const collapse =
                    bootstrap.Collapse.getOrCreateInstance(menu);

                collapse.hide();
            }

        });

    });


// Filter modules by academic year

const yearSelect = document.getElementById('yearSelect');
const gradeRows = document.querySelectorAll('#gradesTable tbody tr');

yearSelect.addEventListener('change', function () {

    const selectedYear = yearSelect.value;

    gradeRows.forEach(function (row) {

        const visible = selectedYear === 'all' ||
                        row.dataset.year === selectedYear;

        row.classList.toggle('d-none', !visible);

    });

    bootstrap.ScrollSpy.getInstance(document.body).refresh();

});
