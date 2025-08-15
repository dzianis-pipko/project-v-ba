const menu = document.querySelector('.menu');
const menuOpenWrapArrow = document.querySelector('.menu-open-wrap');
const menuCloseWrapArrow = document.querySelector('.menu-close-wrap');


menuOpenWrapArrow && menuOpenWrapArrow.addEventListener(
    "click", function () {
        menu.style.transform = 'translateX(0%)';
        menuOpenWrapArrow.style.transform = 'translateX(-100%)';
    }
);

menuCloseWrapArrow && menuCloseWrapArrow.addEventListener(
    "click", function () {
        menu.style.transform = 'translateX(-100%)';
        menuOpenWrapArrow.style.transform = 'translateX(0%)';
    }
)

document.addEventListener(
    'DOMContentLoaded', function () {
        const accordionItems = document.querySelectorAll('.accordion');

        accordionItems.forEach(
            (item, index) => {
                const header = item.querySelector('.accordion-header-link');
                const content = item.querySelector('.accordion-content');
                const plus = item.querySelector('.accordion-header-icon');
                header.addEventListener(
                'click', function () {
                        accordionItems.forEach(
                            accordionItem => {
                            if (accordionItem !== item) {
                                const otherContent = accordionItem.querySelector('.accordion-content');
                                otherContent.classList.remove('active');
                                otherContent.style.maxHeight = 0;
                                content.style.height = 0;
                                const otherPlus = accordionItem.querySelector('.accordion-header-icon');
                                otherPlus.classList.remove('active');
                                otherPlus.style.transform = 'rotate(0deg)';
                            }
                            }
                        );
                        const isActive = content.classList.toggle('active');
                        content.style.maxHeight = isActive ? content.scrollHeight + "px" : 0;
                        content.style.height = isActive ? content.scrollHeight + "px" : 0;
                        plus.style.transform = isActive ? 'rotate(315deg)' : 'rotate(0deg)';
                    }
            );
            }
        );
    }
);

// const performSearch = () => {
//     const searchInput = document.getElementById('searchInput');
//     const searchTerm = searchInput.value.trim();
//     console.log('searchTerm, ', searchTerm)

//     // search operation
//     if (searchTerm !== '') {
//     //   console.log(`search operation: ${searchTerm}`);
//     console.log(`search operation:`);
//     }
// }

// function performAction() {
//     document.getElementById('myButton').disabled = true;
// }

const leftOrRightButtonsLine = document.querySelector('.left-or-right-buttons-line');
const leftOrRightButtonsLineSecond = document.querySelector('.left-or-right-buttons-lineSecond');
const productsCardsWrapGlobal = document.querySelector('.products-cards-wrap-global');

leftOrRightButtonsLine && leftOrRightButtonsLine.addEventListener(
    'click', function (button) {
        if (button.target.classList.contains('left-or-right-buttons-active')) {
            leftOrRightButtonsLineSecond.classList.remove('left-or-right-buttons-active');
            button.target.classList.remove('left-or-right-buttons-active');
            button.target.classList.add('left-or-right-buttons-active');

            if(leftOrRightButtonsLine.classList.contains('left-or-right-buttons-active')) {
                productsCardsWrapGlobal.classList.remove('products-cards-wrap-global-square');
            }
        } else {
            leftOrRightButtonsLineSecond.classList.remove('left-or-right-buttons-active');
            button.target.classList.add('left-or-right-buttons-active');

            if(leftOrRightButtonsLine.classList.contains('left-or-right-buttons-active')) {
                productsCardsWrapGlobal.classList.remove('products-cards-wrap-global-square');
            }
        }
    }
)

leftOrRightButtonsLineSecond && leftOrRightButtonsLineSecond.addEventListener(
    'click', function (buttonSecond) {
        if (buttonSecond.target.classList.contains('left-or-right-buttons-active')) {
            leftOrRightButtonsLine.classList.remove('left-or-right-buttons-active');
            buttonSecond.target.classList.remove('left-or-right-buttons-active');
            buttonSecond.target.classList.add('left-or-right-buttons-active');

            if(leftOrRightButtonsLineSecond.classList.contains('left-or-right-buttons-active')) {
                productsCardsWrapGlobal.classList.add('products-cards-wrap-global-square');
            }
        } else {
            leftOrRightButtonsLine.classList.remove('left-or-right-buttons-active');
            buttonSecond.target.classList.add('left-or-right-buttons-active');

            if(leftOrRightButtonsLineSecond.classList.contains('left-or-right-buttons-active')) {
                productsCardsWrapGlobal.classList.add('products-cards-wrap-global-square');
            }
        }
    }
)

document.addEventListener(
    'click', (e) => {
    e.stopPropagation();
    // проверяем, был ли клик по элементу с классом 'js-videoPoster'
        if (e.target.classList.contains('js-videoPoster')) {
            // отменяем стандартное действие кнопки
            e.preventDefault();

            // находим ближайший родитель по классу 'js-videoWrapper'
            const poster = e.target;
            const wrapper = findClosestParent(poster, 'js-videoWrapper');

            // воспроизводим видео, скрывая постер
            videoPlay(wrapper);
        }
    }
);

// функция для воспроизведения видео и скрытия постера
function videoPlay(wrapper)
{
    // находим iframe внутри родительского элемента
    const iframe = wrapper.querySelector('.js-videoIframe');

    // берем ссылку на видео из атрибута data-src
    const src = iframe.dataset.src;

    // скрываем постер, добавляя класс 'videoWrapperActive'
    wrapper.classList.add('videoWrapperActive');

    // устанавливаем новый src для iframe
    iframe.src = src;
}

// функция для нахождения ближайшего родителя с указанным классом
function findClosestParent(element, className)
{
    while (element && !element.classList.contains(className)) {
        element = element.parentElement;
    }
    return element;
}

// scroll-to-top

const scrollToTopBtn = document.getElementById('scrollToTopBtn');

// Показать/скрыть кнопку при прокрутке
window.addEventListener(
    'scroll', function () {
        if (scrollToTopBtn) {
            if (document.body.scrollTop > 20
                || document.documentElement.scrollTop > 20
            ) {
                scrollToTopBtn.style.display = 'block';
            } else {
                scrollToTopBtn.style.display = 'none';
            }
        }
    }
);

// Плавный скролл при клике на кнопку
scrollToTopBtn &&
    scrollToTopBtn.addEventListener(
        'click', function () {
            scrollToTop();
        }
    );

// Функция для плавного скролла
function scrollToTop()
{
    const currentPosition =
        document.documentElement.scrollTop || document.body.scrollTop;

    if (currentPosition > 0) {
        window.requestAnimationFrame(scrollToTop);
        window.scrollTo(0, currentPosition - currentPosition / 8);
    }
}

const projectsCards = document.querySelectorAll('.projects-card');

projectsCards &&
    projectsCards.forEach(
        function (videoBlock) {
            const video = videoBlock.querySelector('.projects-card__video');

            videoBlock &&
            videoBlock.addEventListener(
                'mouseenter', function () {
                    projectsCards.forEach(
                        function (block) {
                            const blockVideo = block.querySelector(
                                '.projects-card__video'
                            );
                            blockVideo && blockVideo.pause();
                            // blockVideo.currentTime = 0;
                        }
                    );
                    video && video.play();
                }
            );

            // videoBlock && videoBlock.addEventListener('mouseleave', function () {
            //     video.pause();
            //     video.currentTime = 0;
            // });
        }
    );

const projectHeader = document.querySelector('.project-header');
const projectHeaderVideo = document.querySelector('.project-header__video');

if(projectHeaderVideo !== null) {
    projectHeader && projectHeader.addEventListener(
        'mouseenter', function () {
            projectHeaderVideo && projectHeaderVideo.play();
        }
    );
}
// projectHeader &&
//     projectHeader.addEventListener('mouseleave', function () {
//         projectHeaderVideo && projectHeaderVideo.pause();
//         projectHeaderVideo.currentTime = 0;
//     });


const paginationLink = document.querySelector('.project-link-pagination');

paginationLink && paginationLink.addEventListener(
    'click', (e) => {
        e.preventDefault();
        const cards = document.querySelectorAll('.areas-cards__item')

        cards && cards.forEach(card => {
            card.classList.remove('cropper-hidden');
        });
        paginationLink.remove();
    }
);
