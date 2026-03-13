// Phone number validate
const phoneInput = document.getElementById('phone_input');
const phoneButton = document.getElementById('phone_button');
const phoneResult = document.getElementById('phone_result');

const regExp = /^\+996 [25796]\d{2} \d{2}-\d{2}-\d{2}$/

phoneButton.onclick = () => {
    if (regExp.test(phoneInput.value)) {
        phoneResult.textContent = 'OK, GOOD!';
        phoneResult.style.color = 'green';
    }else {
        phoneResult.textContent = 'NO, ERROR X(';
        phoneResult.style.color = 'red';
    }
}

const tabContentBlocks = document.querySelectorAll('.tab_content_block');
const tabContentitems = document.querySelectorAll('.tab_content_item');

const hideTabContent = () => {
    tabContentBlocks.forEach(block => {
        block.style.display = 'none';
    })
    tabContentBlocks.forEach(block => {
        block.classList.remove('tab_content_block_active');
    })
}

const showTabContent = (i = 0) => {
    tabContentBlocks[i].style.display = 'block';
    tabContentBlocks[i].classList.add('tab_content_block_active');
}

hideTabContent()
showTabContent(2)

// tabContentItemsParent.onclick = (event) => {}



