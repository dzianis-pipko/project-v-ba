import Cropper from 'cropperjs';

export default function(){
    const CLASS_LIST = {
        MODAL: 'modal',
        MODAL_ACTIVE: 'modal--active',
        TRIGGER_OPEN: 'js-modal-open',
        TRIGGER_CLOSE: 'js-modal-close',
        TRIGGER_SETTINGS: 'link-Cookies-first',
        TRIGGER_DONE: 'link-Cookies-second',
        TRIGGER_REMOVE: 'link-Cookies-third',
    };

    window.onload = function(){
        showCookieModal();
    };

    function showCookieModal(){
        const modal = document.querySelector('.modal');
        modal && modal.classList.add(CLASS_LIST.MODAL_ACTIVE);
    }

    document.addEventListener('click', (event) => {
        if(event.target.closest(`.${CLASS_LIST.TRIGGER_OPEN}`)){
            event.preventDefault();
            const target = event.target.closest(`.${CLASS_LIST.TRIGGER_OPEN}`);
            const modalId = target.getAttribute('href').replace('#', '');
            const modal = document.getElementById(modalId);

            document.body.style.paddingRight = `${getScrollbarWidth()}px`;
            document.body.style.overflow = 'hidden';

            modal && modal.classList.add(CLASS_LIST.MODAL_ACTIVE);
        }

        if(
            event.target.closest(`.${CLASS_LIST.TRIGGER_CLOSE}`) ||
            event.target.classList.contains(CLASS_LIST.MODAL_ACTIVE)
        ){
            event.preventDefault();
            const modal = event.target.closest(`.${CLASS_LIST.MODAL}`);

            modal && modal.classList.remove(CLASS_LIST.MODAL_ACTIVE);
        }

        if(
            event.target.closest(`.${CLASS_LIST.TRIGGER_SETTINGS}`) ||
            event.target.classList.contains(CLASS_LIST.MODAL_ACTIVE)
        ){
            event.preventDefault();
            const modal = event.target.closest(`.${CLASS_LIST.MODAL}`);

            modal && modal.classList.remove(CLASS_LIST.MODAL_ACTIVE);
        }

        if(
            event.target.closest(`.${CLASS_LIST.TRIGGER_DONE}`) ||
            event.target.classList.contains(CLASS_LIST.MODAL_ACTIVE)
        ){
            event.preventDefault();
            const modal = event.target.closest(`.${CLASS_LIST.MODAL}`);

            modal && modal.classList.remove(CLASS_LIST.MODAL_ACTIVE);
        }

        if(
            event.target.closest(`.${CLASS_LIST.TRIGGER_REMOVE}`) ||
            event.target.classList.contains(CLASS_LIST.MODAL_ACTIVE)
        ){
            event.preventDefault();
            const modal = event.target.closest(`.${CLASS_LIST.MODAL}`);

            modal && modal.classList.remove(CLASS_LIST.MODAL_ACTIVE);
        }
    });

    const getScrollbarWidth = () => {
        const item = document.createElement('div');

        item.style.position = 'absolute';
        item.style.top = '-9999px';
        item.style.width = '50px';
        item.style.height = '50px';
        item.style.overflow = 'scroll';
        item.style.visibility = 'hidden';

        document.body.appendChild(item);
        const getScrollbarWidth = item.offsetWidth - item.clientWidth;
        document.body.removeChild(item);

        return getScrollbarWidth;
    };

    // IMAGE PICKER MODAL
    const imagePickerButtons = [
        ['#button__profile-img', '.modal__image-picker', '.image-picker'],
        ['#button__profile-cropper', '.modal__image-cropper', '.image-cropper'],
        ['#button__image-ai', '.modal__loader', '.loader-content']
    ];

    function handleOpenModal(containerSelector, contentSelector){
        const modalContainer = document.body.querySelector(containerSelector);

        if(modalContainer.classList.contains('modal-open')){
            modalContainer.removeEventListener('click', () => handleOpenModal(containerSelector, contentSelector));

            modalContainer.classList.remove('modal-open');
            modalContainer.style.display = 'none';
        }else{
            modalContainer.querySelector(contentSelector)
                .addEventListener('click', (event) => {
                    event.stopPropagation();
                })

            modalContainer.addEventListener('click', () => handleOpenModal(containerSelector, contentSelector));

            modalContainer.classList.add('modal-open');
            modalContainer.style.display = 'flex';
        }
    }

    imagePickerButtons.map(([buttonClass, containerSelector, contentSelector]) => {
        const button = document.body.querySelector(buttonClass);

        if(button){
            button.addEventListener('click', () => handleOpenModal(containerSelector, contentSelector));

        }
    })

    function getRoundedCanvas(sourceCanvas){
        let canvas = document.createElement('canvas');
        let context = canvas.getContext('2d');
        let width = sourceCanvas.width;
        let height = sourceCanvas.height;

        canvas.width = width;
        canvas.height = height;
        context.imageSmoothingEnabled = true;
        context.drawImage(sourceCanvas, 0, 0, width, height);
        context.globalCompositeOperation = 'destination-in';
        context.beginPath();
        context.arc(width / 2, height / 2, Math.min(width, height) / 2, 0, 2 * Math.PI, true);
        context.fill();
        return canvas;
    }

    jQuery(function($){
        let canvas = $('#cropper-canvas');
        if(canvas.get(0) !== undefined){
            let context = canvas.get(0).getContext('2d');
            let $result = $('.image-cropper-result');

            $('#button__profile-cropper').on('change', function(){
                if(this.files && this.files[0]){
                    if(this.files[0].type.match(/^image\//)){
                        var reader = new FileReader();
                        reader.onload = function(evt){
                            var img = new Image();
                            img.onload = function(){
                                context.canvas.height = img.height;
                                context.canvas.width = img.width;
                                context.drawImage(img, 0, 0);
                                debugger;
                                var cropper = canvas.cropper({
                                    minContainerWidth: 960,
                                    minContainerHeight: 450,
                                    aspectRatio: 1
                                });
                                $('.image-cropper__save-btn').click(function(){
                                    $result.html('');
                                    let croppedCanvas = canvas.cropper('getCroppedCanvas');
                                    let croppedImageDataURL = getRoundedCanvas(croppedCanvas).toDataURL("image/png");
                                    $result.append($('<img>').attr('src', croppedImageDataURL));
                                    jQuery(function($){
                                        $.ajax({
                                            url: '/wp-admin/admin-ajax.php',
                                            type: 'POST',
                                            data: {
                                                action: 'set_image_profile',
                                                image_data: croppedImageDataURL
                                            },
                                            success: function(result){
                                                console.log(result);
                                                window.location.href = '/personal-account/';
                                            }
                                        });
                                    });
                                    $('#button__profile-img > img').attr('src', croppedImageDataURL);
                                    $('.modal-open').attr('style', 'display:none');
                                });
                            };
                            img.src = evt.target.result;
                        };
                        reader.readAsDataURL(this.files[0]);
                    }else{
                        alert("Invalid file type! Please select an image file.");
                    }
                }else{
                    alert('No file(s) selected.');
                }
            });
        }
    });
}
