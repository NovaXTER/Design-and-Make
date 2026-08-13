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
        boxElem.tabIndex = 0
        boxElem.spellcheck = false
        boxElem.classList.add('box')
        boxElem.style.overflow = "auto"
        boxElem.style.background = BgColor
        boxElem.style.resize = "both"
        boxElem.style.boxShadow = 'rgba(17, 12, 46, 0.15) 0px 48px 100px 0px'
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
    
    saveData()

}

container.addEventListener('click' , checker)

function checker(e){
    const elem = e.target

    elem.addEventListener('mousedown' , selectFunc)
}




function selectFunc(e){
    const elem = e.target
    elem.focus()
    console.log('box was selecteds')
    elem.addEventListener('keydown', function(e){
       if(e.key == 'Delete'){ 
        elem.remove() 
        saveData()
    }

    })
        // document.addEventListener('mouseup' , unselectFunc)
}




function saveData(){
    const boxs = document.querySelectorAll('.box')
    const boxData = [];
    boxs.forEach((box)=>{
        const content = box.querySelector('.content').textContent
        const headline = box.querySelector('.headline').textContent
        const bgcolor = box.style.background
        const width = box.style.width
        const height = box.style.height
        boxData.push({ headline  ,content , bgcolor , width , height}) 
    })
    localStorage.setItem("myBoxs" , JSON.stringify(boxData))
}


window.addEventListener("load",loadData)

function loadData(){
    const  datas = localStorage.getItem('myBoxs')
    const data = JSON.parse(datas)
    console.log(data)

    data.forEach(element => {
        console.log(element)
           const boxElem = document.createElement('div')
           boxElem.classList.add('box')
           boxElem.tabIndex = 0 
           boxElem.style.width = element.width
           boxElem.style.height = element.height
           boxElem.contentEditable = true 
           boxElem.spellcheck = false  ;
           boxElem.style.resize = 'both' ;
           boxElem.style.background = element.bgcolor 

    const headline = document.createElement('div')
    headline.classList.add('headline')
        headline.textContent = element.headline
        headline.contentEditable = true
        headline.style.background = element.background
        headline.style.filter = 'grayscale(70%)'

    const content = document.createElement('div')
    content.contentEditable = true
    content.classList.add('content')
    content.textContent = element.content
    
    boxElem.appendChild(headline)
    boxElem.appendChild(content)
    container.appendChild(boxElem)
    });
}

container.addEventListener('input' , () => {
    saveData()
})
