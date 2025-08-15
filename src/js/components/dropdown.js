export default function () {
    const dropdowns = document.querySelectorAll('.filter-dropdown');

    dropdowns && dropdowns.forEach(
        function (dropdown) {
            const applyButton = dropdown.querySelector('.apply-button');
            const closeFilter = dropdown.querySelector('.close-filter');

            applyButton.addEventListener(
                'click', function () {
                    const dropdownId = applyButton.getAttribute('data-dropdown-id');
                    applyFilterHandler(dropdownId);
                }
            );

            closeFilter.addEventListener(
                'click', function () {
                    const closeFilterId = closeFilter.getAttribute(
                        'data-close-filter-id'
                    );
                    closeFilterHandler(closeFilterId);
                }
            );

            const headerContent = dropdown.querySelector('.header-content');
            const optionsList = dropdown.querySelector('.options-list');

            dropdown.addEventListener(
                'mouseover', function () {
                    const optionsListWidth = optionsList.offsetWidth;
                    const headerWidth = dropdown.offsetWidth;

                    if (optionsListWidth > headerWidth) {
                        headerContent.style.transition = 'all 0.3s ease-in-out';
                        headerContent.style.width = optionsListWidth + 'px';

                    }
                }
            );

            dropdown.addEventListener(
                'mouseleave', function () {
                    headerContent.style.transition = 'all 0.3s ease-in-out';
                    headerContent.style.width = '100%';

                }
            );
        }
    );

    function applyFilterHandler(dropdownId)
    {
        const dropdown = document.getElementById(dropdownId);
        const checkboxes = dropdown.querySelectorAll(
            '.options-list input[type="checkbox"]:checked'
        );
        const headerСontentWrap = dropdown.querySelector(
            '.header-content__wrap'
        );

        if (checkboxes.length > 0) {
            headerСontentWrap &&
                headerСontentWrap.classList.add('header-content__wrap--edit');
        } else {
            headerСontentWrap &&
                headerСontentWrap.classList.remove(
                    'header-content__wrap--edit'
                );
        }

        //...
        const selectedValues = Array.from(checkboxes).map(
            (checkbox) => checkbox.nextElementSibling.textContent
        );
        console.log(`Selected values in ${dropdownId}:`, selectedValues);
    }

    function closeFilterHandler(closeFilterId)
    {
        const dropdown = document.getElementById(closeFilterId);
        const headerСontentWrap = dropdown.querySelector(
            '.header-content__wrap'
        );
        const checkboxes = dropdown.querySelectorAll('input[type="checkbox"]');

        if (headerСontentWrap) {
            if (headerСontentWrap.classList.contains(
                'header-content__wrap--edit'
            )
            ) {
                checkboxes.forEach(
                    function (checkbox) {
                        checkbox.checked = false;
                    }
                );
                headerСontentWrap.classList.remove(
                    'header-content__wrap--edit'
                );
            }
        }
    }
}