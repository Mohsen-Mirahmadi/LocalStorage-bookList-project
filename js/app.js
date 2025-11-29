const $ = document;
let inputAdd = $.querySelector('.btn.btn-warning.btn-block')
let title = $.querySelector('#title')
let author = $.querySelector('#author')
let year = $.querySelector('#year')
let tBody = $.querySelector('#book-list')
let elemArry = [];
function addBooklist(){
    event.preventDefault()
    let valueTitle = title.value ;
    let valueAuthor = author.value ;
    let valueYear = year.value ;
    if(valueTitle == '' || valueAuthor == '' || valueYear == '' || isNaN(valueYear)){
        alert('Enter the inputs correctly :)')
    }else{
        let objectElem ={
            name: valueTitle ,
            author: valueAuthor ,
            year: valueYear
        }
        elemArry.push(objectElem)
        localSave(elemArry)
        createList(elemArry)
    }
}
function localSave(arryList){
    localStorage.setItem('list' , JSON.stringify(arryList))
}
function createList(arryList){
    let trElem , thName , thauthor , thYear;
    title.value = '';
    author.value = '';
    year.value = '';
    tBody.innerHTML = ''
    arryList.forEach(function(list){
        trElem = $.createElement('tr')
        thName = $.createElement('th')
        thName.innerHTML = list.name;
        thauthor = $.createElement('th')
        thauthor.innerHTML = list.author;
        thYear = $.createElement('th');
        thYear.innerHTML = list.year;
        trElem.append(thName , thauthor , thYear);
        tBody.append(trElem);
    })
    title.focus()
}
function getLocalSave(){
    let listArry = JSON.parse(localStorage.getItem('list'))
    if (listArry) {
        elemArry = listArry;
    }else{
        elemArry =[]
    }
    createList(elemArry)
}
window.addEventListener('load' , getLocalSave)
inputAdd.addEventListener('click' , addBooklist)
document.addEventListener('keydown' , function(event){
    if (event.key === 'Enter') {
        addBooklist()
    }
    
})
