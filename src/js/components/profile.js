export default function () {

    let radioBtn = document.querySelectorAll('input[name="ai_image"]');

    radioBtn.forEach(
        radio => {
            radio.addEventListener(
            'change', (event) => {
                    let textarea = document.querySelector('.profile-card__image-ai__text textarea');
                    if(textarea !== null) {
                        textarea.value = event.currentTarget.value;
                        markSelectedElement(event.currentTarget.parentElement);
                    }
            }
        );
        }
    );

    function markSelectedElement(currentElement)
    {
        let markers = document.querySelectorAll('.profile-card__image-ai__selected');
        for(let i = 0; i < markers.length; i++){
            if(currentElement === markers[i].parentElement) {
                markers[i].classList.add('active');
            }else{
                markers[i].classList.remove('active');
            }
        }
    }
}
