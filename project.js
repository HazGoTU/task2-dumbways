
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
    let formData = JSON.parse(localStorage.getItem("formData")) || []
    // let imgData = []
    let formId= 1
    
       //card will be showed up in container upon submit
// add project end    
    let db
    const dbReq = indexedDB.open("fileCacheDB",2)
    
    dbReq.onupgradeneeded = (e) => {
         db = e.target.result
        db.createObjectStore("files",{ keyPath:"id" ,autoIncrement:true})
    }
    dbReq.onsuccess = (e) => {
         db = e.target.result
        console.log("IndexDB is ready to use")
        renderCard()
        
    }
    function saveFileToDB(file){
        return new Promise((resolve, reject)=>{
            const reader = new FileReader()
            reader.onload = () => {
                const tx = db.transaction("files", "readwrite")
                const store = tx.objectStore("files")
                const addReq = store.add({name:file.name, imageData:reader.result})
                addReq.onsuccess = (e) => resolve(e.target.result)
                addReq.onerror = reject
            }
            reader.readAsDataURL(file)
        })
    }
    function getFileDB(id){
        return new Promise((resolve)=>{
            const tx = db.transaction("files", "readonly")
            const store = tx.objectStore("files")
            const req = store.get(Number(id))
            req.onsuccess = (e) => resolve(e.target.result ? e.target.result.imageData : null)

        })
    }
    form.addEventListener('submit', async (event)=>{
        
         // The window will not reload when the event is submitted
    
        //get each of value from input when event executed
        const projectName = document.getElementById('projectName').value
        const startDate =document.getElementById('inputStartDate').value
        const endDate =document.getElementById('inputEndDate').value
        const description =document.getElementById('Textarea').value
        const technologies = document.querySelectorAll('input[name="technologies"]:checked')
        //calculating the duration,the each of duration converted into weeks,days,months
        const duration = new Date(endDate) - new Date(startDate)
        durationInDays = duration / (1000 * 60 * 60 *24)
        durationInMonths = Math.floor(durationInDays / 30)

       if(formData.length > 0 ){
        formId = Number(formData.length + 1)
          
        }else(
            formId = 1
        )

        console.log(durationInDays + " days")
        console.log(Math.floor(durationInMonths) + " months")

        // technologies.forEach(data => techData.push(data.value))
        let techData = []       
        // image data declaration
        const image = document.getElementById('formFile').files[0]
        if (!image){
            alert("please select an image!")
            return
        }
        const imgId = await saveFileToDB(image)
        // const img = Array.from(image.files)
        // const file = img.map(f => f.name)
        // imgData = imgData.concat(file)
        
        
        
        
        formData.push({
            id: `card-${formId}`,
            projectName: projectName,
            startDate: startDate,
            endDate: endDate,
            duration:durationInMonths,
            description: description,
            technologies: techData,
            image: imgId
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
                    techIcon += `<i class ="fa-brands${icons[tc].class}" value="${tc}"></i>`
                } else if(icons[tc].lib === "bootstrap"){
                    techIcon += `<i class ="bi bi-${icons[tc].class}" value="${tc}"></i>`
                } else if(icons[tc].lib === "fontawesome-solid"){
                    techIcon += `<i class ="fa-solid${icons[tc].class}" value="${tc}"></i>`
                }
            }// manipulation of icons data into an tag icon as an <i>
        console.log(techIcon)
            
        techData.push(techIcon)

        })

        console.log(techData)
        
       
       localStorage.setItem('formData',JSON.stringify(formData))
        
       event.target.reset()
    
    })
    console.log(formData)
    
    
     async function renderCard(){
            const cardContainer = document.getElementById('cardContainer')
            cardContainer.innerHTML = ""
             for ( const fd of formData){
                const imageData = await getFileDB(fd.image)
                const card= document.createElement("div")
                card.innerHTML =` <div class="card p-2 shadow" style="width: 18rem;" id="${fd.id}">
                      <img src="${imageData}" class="card-img-top rounded  " alt="card-image"  id="cardImage" >
                      <div class="card-body">
                        <div style="display: flex; flex-direction: row;align-items: center;">
                          <h5 class="card-title" id="title" style="font-weight: bold;" >${fd.projectName}-<h5 id="launching" style="font-weight: bold;">${fd.endDate.slice(0,4)}</h5></h5>
                        </div>
                        <p id="durasi" class="text-body-tertiary fst-italic">${fd.duration} Month</p>
                        <div>
                          <p class="card-text" id="cardDescription" style="display: -webkit-box;-webkit-line-clamp: 4;-webkit-box-orient: vertical;overflow: hidden;text-overflow: ellipsis;">
                          ${fd.description}</p>
                          <a href="detailproject-card.html?id=${fd.id}" style="text-decoration: none; font-style: italic;" onclick="showDetail()" >more...</a>
                        </div>           
                      </div>
                      <div id="technologiesContainer" class="m-3" style="display:flex;align-items:center;gap:10px;font-size:20px;" >${fd.technologies.join('')}</div>
                      <div class="card-body col-12 d-flex justify-content-center flex-row gap-1">
                        <button class="col-6 text-bg-dark rounded edit-btn">edit</button>
                        <button class="col-6 text-bg-dark rounded delete-btn" id=${fd.id}>delete</button>
                      </div>    
                    </div>`//rendering  card HTML from formData
                     
                    cardContainer.appendChild(card)
                   
             }
        }


        cardContainer.addEventListener('click', (e)=>{
            
            if(e.target.classList.contains('delete-btn')){
            let projectsData = JSON.parse(localStorage.getItem('formData')) || []
            const toDelete = projectsData.find(t=>t.id === e.target.id)
          if(toDelete){
            let newProjects= projectsData.filter(f => f.id !== toDelete.id)
            localStorage.setItem('formData',JSON.stringify(newProjects))
            renderCard()
          }
        }
        })
   
        console.log(formData)
    