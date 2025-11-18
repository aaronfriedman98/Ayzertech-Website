const tr = document.querySelectorAll('.tr');
const plusBtn = document.querySelectorAll('.toggle-icon');
const paragraphs = document.querySelectorAll('.p');
let position = 0;
// mobile variables
const mp = document.querySelectorAll('.mp');
const spaces = document.querySelectorAll('.space');
let len = plusBtn.length;

// Define your media query
const mediaQuery = window.matchMedia("(min-width: 981px)");

function applyClass() {
    if (mediaQuery.matches && paragraphs.length > 0 && plusBtn.length > 0) {
        paragraphs[0].classList.add('appear');
        plusBtn[0].classList.add('fa-circle-check');
        plusBtn[0].classList.remove('fa-circle-plus');
    } else {
        paragraphs[0].classList.remove('appear');
        plusBtn[0].classList.add('fa-circle-plus');
        plusBtn[0].classList.remove('fa-circle-check');
    }
}
applyClass();
mediaQuery.addListener(applyClass);

for (let i = 0; i < len; i++) {
    tr[i].addEventListener('click', function () {

        // Close previously open item
        if (position !== i && position >= 0 && position <= 7) {
            paragraphs[position].classList.remove('appear');
            plusBtn[position].classList.remove('fa-circle-check');
            plusBtn[position].classList.add('fa-circle-plus');
        }

        // Toggle current one
        paragraphs[i].classList.toggle('appear');
        mp[i].classList.toggle('mobileToggle');

        if (plusBtn[i].classList.contains('fa-circle-plus')) {
            plusBtn[i].classList.remove('fa-circle-plus');
            plusBtn[i].classList.add('fa-circle-check');
        } else {
            plusBtn[i].classList.remove('fa-circle-check');
            plusBtn[i].classList.add('fa-circle-plus');
        }

        // Handle spacing
        const spaceClasses = [
            'addSpace1', 'addSpace2', 'addSpace3', 'addSpace4',
            'addSpace5', 'addSpace6', 'addSpace7', 'addSpace8'
        ];
        spaces[i].classList.toggle(spaceClasses[i]);

        position = i;
    });
}
