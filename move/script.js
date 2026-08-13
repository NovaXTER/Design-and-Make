const box = document.getElementById('box')
const container = document.getElementById('container')
const cardlist = document.getElementById('cardlist')




cardlist.addEventListener('click', (e)=>{
    let elem = e.target 
    elem.addEventListener('click' , createBox)
   
})

function createBox(e){
    const elem = e.target
    const BgColor  = elem.dataset.color 

    console.log(BgColor)

    const boxElem = document.createElement('div')
    boxElem.spellcheck = false
    boxElem.classList.add('box')
        boxElem.style.background = BgColor
        boxElem.style.resize = "both"
    // boxElem.textContent = e.target.textContent

    const headline = document.createElement('div')
    headline.classList.add('headline')
        headline.contentEditable = true
        headline.style.background = BgColor
        headline.style.filter = 'grayscale(70%)'

       
    const content = document.createElement('div')
    content.contentEditable = true
    content.classList.add('content')
    content.textContent = e.target.textContent
    
    boxElem.appendChild(headline)
    boxElem.appendChild(content)
    container.appendChild(boxElem)

}

container.addEventListener('click' , checker)

function checker(e){
    const elem = e.target
    
    if(elem.classList.contains('box')){
        console.log(e.target)
    }
}