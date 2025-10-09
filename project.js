
// //membuat array library target className untuk dideklarasikan sebagai item icon di html


// const cardData ={image:"/asssets/greenactionapp.png", 
//                        projectName:"Green Action App",
//                        launchingDate:"2025",
//                        duration:"1 Month",
//                        description:"Green Action muncul sebagai respons terhadap meningkatnya permasalahan lingkungan seperti pencemaran, deforestasi, dan perubahan iklim yang semakin nyata dampaknya di kehidupan sehari-hari.",
//                        technologies: iconContainer }

// const title =document.getElementById('title')
// const launching = document.getElementById('launching')
// const duration = document.getElementById('durasi')
// const description =document.getElementById('cardDescription')
// const image = document.getElementById('cardImage')


// title.innerHTML= `${cardData.projectName}`
// launching.innerHTML= "-"+`${cardData.launchingDate}`
// title.style.display= "flex"
// title.style.flexDirection= "row"
// duration.innerHTML=  `duration:${cardData.duration}`
// description.innerHTML=`${cardData.description}`
// image.src=`${cardData.image}`

// let cardContainer = document.getElementById('cardContainer')


// console.log(cardContainer)
// function duplicateCard(count = 3) {
//     const cardContainer = document.getElementById('cardContainer');
//     const container2 = document.getElementById('container2');
//     container2.innerHTML = ""; 

//     for (let i = 0; i < count; i++) {
//         container2.innerHTML += cardContainer.outerHTML;
//     }
// }
// window.onload = function() {
//     duplicateCard(3); 
// }

// //form input value
// let projectCardId = 0;
// let projectCardsData = [];

// // const form = document.getElementById('projectForms')
// // form.addEventListener('submit',function(getValue){
// //    getValue.preventDefault()
// //    const projectName = document.getElementById('projectName').value
// //    for ()
// // })
// const exampleFormData = []
// exampleFormData.push({
//     projectName: "Project Example",
//     launchingDate: "2023-10-01", }
//   )
//     console.log(exampleFormData.length)
//     for (let i=0; i<exampleFormData.length;i++){
        
//     }


//add prtojct start
    const form =document.querySelector('form')
    let formData = []
    let formId = 1

    form.addEventListener('submit', function(event){
        
        event.preventDefault() // The window will not reload when the event is submitted

        //get each of value from input when event executed
        const projectName = document.getElementById('projectName').value
        const startDate =document.getElementById('inputStartDate').value
        const endDate =document.getElementById('inputEndDate').value
        const description =document.getElementById('Textarea').value
        const technologies = document.querySelectorAll('input[name="technologies"]:checked')
        //calculating the duration,the each of duration converted into weeks,days,months
        const duration = new Date(endDate) - new Date(startDate)
        durationInDays = duration / (1000 * 60 * 60 *24)
        durationInMonths = durationInDays / 30
        durationInWeeks = durationInDays / 7
        

        console.log(durationInWeeks + " weeks")
        console.log(durationInDays + " days")
        console.log(Math.floor(durationInMonths) + " months")

        // technologies.forEach(data => techData.push(data.value))
        let techData = []       
        // image data declaration
        const image = document.getElementById('formFile')
        let imgData = []
        let img = document.createElement('img')
        const fileImg = Array.from(image.files) //each of executable result form value of img input saved into variable,
        imgData = imgData.concat(fileImg) //after value result is saved into the variable,all of them saved into Array data
        imgData.slice(-imgData.length).forEach(file=>{
            const imgUrl = URL.createObjectURL(file)
            img.src = imgUrl
        })// each of datas in the array will retrieved and converted into an URL,while datas is called back it will be showed into its URL
        console.log(imgData)
        formData.push({
            id: `card-${formId++}`,
            projectName: projectName,
            startDate: startDate,
            endDate: endDate,
            description: description,
            technologies: techData,
            image: img.src
        })//after all of datas are declarated into  their resprective data types,all of them will  be stored into the Array of main data
        
        let icons = {
            node: {lib:"fontawesome",class:" fa-node"},
            typescript:{lib:"bootstrap",class:"typescript"},
            react:{lib:"fontawesome",class:" fa-react"},
            sql:{lib:"fontawesome-solid",class:" fa-database"}
        }//declaration  of icons data type
       
        
         technologies.forEach(icon => {
            let tc = icon.value
            let techIcon = ""
            if(icons[tc]){
                if(icons[tc].lib === "fontawesome"){
                    techIcon += `<i class ="fa-brands${icons[tc].class}"></i>`
                } else if(icons[tc].lib === "bootstrap"){
                    techIcon += `<i class ="bi bi-${icons[tc].class}"></i>`
                } else if(icons[tc].lib === "fontawesome-solid"){
                    techIcon += `<i class ="fa-solid${icons[tc].class}"></i>`
                }
            }else{
                return 0
            }// manipulation of icons data into an tag icon as an <i>



            // for (let key in icons){
            // let i = document.createElement("i");
            // if(icons[key].lib === "fontawesome"){
            //     i.className = "fa-brands" + icons[key].class
            // } else if (icons[key].lib === "bootstrap"){
            //     i.className = "bi bi-" + icons[key].class
            // }
        //   }
        console.log(techIcon)
            
        techData.push(techIcon)

        })

        console.log(techData)
        console.log(formData)
        const container = document.getElementsByClassName('container')
        const card = ` <div class="card p-2 shadow" style="width: 18rem;" id="${formData[formData.length -1].id}">
                  <img src="${img.src}" class="card-img-top rounded  " alt="card-image"  id="cardImage" >
                  <div class="card-body">
                    <div style="display: flex; flex-direction: row;align-items: center;">
                      <h5 class="card-title" id="title" style="font-weight: bold;" >${formData[formData.length -1].projectName}-<h5 id="launching" style="font-weight: bold;">${endDate.slice(0,4)}</h5></h5>
                    </div>
                    <p id="durasi" class="text-body-tertiary fst-italic">${Math.floor(durationInMonths)} Month</p>
                    <div>
                      <p class="card-text" id="cardDescription" style="display: -webkit-box;-webkit-line-clamp: 4;-webkit-box-orient: vertical;overflow: hidden;text-overflow: ellipsis;">
                      ${formData[formData.length -1].description}</p>
                      <a href="/detailproject.html" style="text-decoration: none; font-style: italic;" onclick="showDetail()" >more...</a>
                    </div>           
                  </div>
                  <div id="technologiesContainer" class="m-3" style="display:flex;align-items:center;gap:10px;font-size:20px;" >${formData[formData.length-1.].technologies.join('')}</div>
                  <div class="card-body col-12 d-flex justify-content-center flex-row gap-1">
                    <button class="col-6 text-bg-dark rounded">edit</button>
                    <button class="col-6 text-bg-dark rounded">delete</button>
                  </div>    
                </div>`//rendering  card HTML from formData 

       container[0].innerHTML += card //card will be showed up in container upon submit
// add project end    
     
    }) 

    // function showDetail(){
    //     Window.onload.location.href="/detailproject.html"
    //   }