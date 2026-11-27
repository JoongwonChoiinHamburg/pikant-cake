'use strict';

function Mobile(){
	return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);}
	
    if (Mobile()){// 모바일일 경우
        console.log('mobile');
    } else {// 모바일 외
        console.log('pc');
        document.querySelector('.access__pc').classList.remove('hidden');
    }

//not sure if it works right
let vh = window.innerHeight * 0.01;
document.documentElement.style.setProperty("--vh", `${vh}px`);
function setScreenSize() {
    let vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
}
setScreenSize();
window.addEventListener('resize', () => setScreenSize());


const header = document.querySelector('.header');
const title = document.querySelector('.title');
const finish = document.querySelector('.finish');

const posList = document.querySelector('.header__positions')
const itemList = document.querySelector('.header__items');
const popUp = document.querySelector('.pop-up');
const field = document.querySelector('.field');
const cake = document.querySelector('.cake');

const titleBtns = document.querySelector('.title__buttons');
const closeBtn = document.querySelector('.close');
const aboutPopUp = document.querySelector('.pop-about');

let category = 'a';
let item = {a:false, b: false, c: false, d: false, e: false};
let unlocked = false;
const code = ['pikant', 'joongwon'];
const wishes = ['Pikant wishes you a new year filled with love.','Pikant wishes you a new year with comforting teatimes.','Pikant wishes you a sweet new year.','Pikant keep our fingers crossed for you this year.','Pikant wishes you have plenty time for a picnic this year.','Pikant wishes you a new year full of groovy parties.', 'Pikant wishes you a new year brings unexpected blessings.', 'Pikant wishes you a cute and delightful new year.', 'Pikant wishes you a new year with unexpected pleasure.', 'Pikant wishes you a happy new year!', 'Pikant wishes you a new year be filled with magical moments.', 'Sorry, Pikant ate your cake. Please try it again.']
const backgroundColor = ['1764FF', 'EFAC9A', 'EF7575', '498449', '59814F', '3D4B84', '2A3837', '685299', '76B1B9', '032E44', '110E23', '8DA8C4'];
const backgroundLength = wishes.length;

//show me the first cake sheet
field.querySelectorAll('.field-item')[1].style.opacity=1;

closeBtn.addEventListener('click', ()=>{
    aboutPopUp.classList.add('hidden');
})

// 카테고리를 누르면 헤더에 해당 데코들이 나타남. stray category items(a~e) 
function getItems(){
    const items = document.querySelectorAll('.item');
    for(let i = 0; i<items.length; i++){
        items[i].dataset.category = category;
        items[i].dataset.item = i;
        items[i].innerHTML = `<img src="img/item_${category}/${category}${i}.png" alt="">`;
    }
}

//인풋 필드(기존 f 카테고리)관련
function unLock(value){
    for(let i = 0; i < code.length; i++){
        if (code[i] === value){
            alert('Thank you!');
        }
    }
    unlocked = true;
}
function onClick(input){
    // console.log(input.value);

    unLock(input.value);

    input.value='';
    popUp.classList.add('hidden');
    cake.classList.remove('disable');
}
//가리는 방식
posList.addEventListener('click', (e)=>{
    selectMarker(e, 'position');
    if(category === 'f'){
        popUp.classList.remove('hidden');
        cake.classList.add('disable');

        const input = document.querySelector('.input-field')
        input.focus();
        input.addEventListener('keypress', (e)=>{
            if(e.key === 'Enter'){
                onClick(input);
            }
        })
    } else{
        getItems()

        const items = document.querySelectorAll('.item');
        for(let i = 0; i<items.length; i++){
            items[i].id && items[i].removeAttribute('id')
        }

        // 카테고리 내 기존 selected item 있으면 그걸 표시해주고, 없으면 0번 item에 해 주기 
        item[category] ? items[item[category]].id = 'selected-item' : items[0].id = 'selected-item';
        const selectedItem = document.querySelector('#selected-item');
        selectedItem.scrollIntoView({behavior:'smooth'});
    }
});



function selectMarker(e, sth){ //eg. position, item
    if (e.target.parentNode.tagName ==='LI'){
        const positions = document.querySelectorAll(`.${sth}`);
        for(let i = 0; i<positions.length; i++){
            positions[i].id && positions[i].removeAttribute('id')
        }
        e.target.parentNode.id = `selected-${sth}`;
        category = e.target.parentNode.dataset.category;
    }
}



//트랜지션 관련
function beforeTransition(item){
    item.style.visibility = 'hidden';
    item.style.opacity = 0;
}
function doTransition(item, time){
    // console.log(item.style.visibility);

    item.style.visibility = 'visible';
        item.style.opacity = 1;

        //원래 있던 트랜지션을 생략하기로.
    // setTimeout(function(){
    //     console.log('setTimeout start');
    //     item.style.visibility = 'visible';
    //     item.style.opacity = 1;
    // }, time);

}
//데코 클릭했을 떄 fade in/out트랜지션 처리하는 부분
//*현재 아무것도 없는 상태에서 첫 번째 등장할 때만 트랜지션이 됨.



//*여기서 selected item 기억해줘야 함
itemList.addEventListener('click', (e)=>{

    if(e.target.parentNode.dataset.item){ //이미지 사이를 눌렀을 경우 방지
            //해당 아이템을 필드에 넣어 주기
    let itemNum = e.target.parentNode.dataset.item
    const fieldItem = field.querySelector(`[data-category=${category}]`);
    beforeTransition(fieldItem); //opacity 0이 됨
    fieldItem.src = `img/item_${category}/${category}${itemNum}_all.png`;
    
    doTransition(fieldItem, 150);
    //아이템 기억해주기
    item[category] = itemNum;

    selectMarker(e, 'item');
    }

});



function selectFirstItem(){
    const items = document.querySelectorAll('.item');
    for(let i = 0; i<items.length; i++){
        items[i].id && items[i].removeAttribute('id')
    };
    items[0].setAttribute('id', 'selected-item');
}


titleBtns.addEventListener('click', (e)=>{
    if(e.target.classList.contains('refresh')){
        field.innerHTML = '<img src="img/plate.png" alt="" class="field-item"><img src="img/item_a/a0_all.png" alt="" class="field-item" data-category="a"><img src="img/transperent.png" alt="" class="field-item" data-category="b"><img src="img/transperent.png" alt="" class="field-item" data-category="c"><img src="img/transperent.png" alt="" class="field-item" data-category="d"><img src="img/transperent.png" alt="" class="field-item" data-category="e"><img src="img/transperent.png" alt="" class="field-item" data-category="f">';
        category = 'a';
        const positions = document.querySelectorAll('.position');
        for(let i = 0; i<positions.length; i++){
            positions[i].id && positions[i].removeAttribute('id')
        };
        positions[0].setAttribute('id', 'selected-position');
        getItems();
        selectFirstItem(); //to the first cake sheet
        const fieldItems = field.querySelectorAll('.field-item');
        fieldItems[0].style.opacity=1; //받침
        fieldItems[1].style.opacity=1; //cake sheet

    } //img 안 쓰면서 parentNode를 지움
    else if(e.target.classList.contains('done')){
        //clear screen
        header.classList.add('hidden');
        title.classList.add('hidden');
        // console.log(header, title);

        const fieldItem = document.querySelectorAll('.field-item');
        beforeTransition(fieldItem[0]);
        const randomBg = Math.floor(Math.random() * backgroundLength);
        fieldItem[0].src = `img/background/${randomBg}.png`
        document.querySelector('.cake').style.backgroundColor = `#${backgroundColor[randomBg]}`;
        if (randomBg === 11){ //pikant ate your cake
            for(let i = 1; i < fieldItem.length; i++){
                fieldItem[i].src = 'img/transperent.png';
            }
        }

        doTransition(fieldItem[0], 300);

        setTimeout(()=>{doneInfos(randomBg)}, 300);
        // doneInfos(randomBg);

    }
    else if(e.target.classList.contains('about')){
        aboutPopUp.classList.remove('hidden');
    }
})

function doneInfos(num){
    finish.querySelector('.second').textContent = wishes[num];
    finish.style.visibility='visible';
}
