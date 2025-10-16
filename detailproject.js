const formData = JSON.parse(localStorage.getItem("formData"))
console.log(formData)
const params = new URLSearchParams(window.location.search)
const id = params.get('id')
const detailProject = formData.find(d => d.id == id)
const detailList = document.querySelector('main')
    function getFileDB(id){
        return new Promise((resolve, reject) => {
    const dbReq = indexedDB.open("fileCacheDB")
    dbReq.onsuccess = (e) => {
        const db = e.target.result
        const tx = db.transaction('files', 'readonly')
        const store = tx.objectStore('files')
        const req = store.get(Number(id))
        req.onsuccess = (e) => resolve(e.target.result ? e.target.result.imageData : null)
        req.onerror = () => reject(req.error)
    }
    dbReq.onerror = () => reject(dbReq.error)
 })
}
async function showDetail(){
 if(detailProject){
    const imgData = await getFileDB(detailProject.image)
    let forTech = detailProject.technologies
    detailList.innerHTML =`<div class="d-flex flex-column my-6 align-items-center gap-4 " >
             <h1 id="tittle">${detailProject.projectName}</h1>
             <div class="container ">
                <img src="${imgData}" alt="" style="max-width: 450px;max-height:450px ;" id="imgDemo">
                <div style="display: flex;flex-direction: column; gap: 40px;">
                    <div class="duration d-flex flex-column gap-2" id="duration">
                        <h5>Duration</h5>
                        <i class="bi bi-calendar-week" ><span style="font-size:medium;">${detailProject.startDate}-${detailProject.endDate}</span></i>
                        <i class="bi bi-clock-history" ><span style="font-size: medium;font-style:italic;">${detailProject.duration} Month</span></i>
                    </div>
                    <div>
                        <h5>Technologies</h5>
                        <div style="display: grid;grid-template-columns: auto auto ;font-size: 1.5rem;width: 300px;">
                           <div class="icon-container" style="display:grid;grid-template-columns:auto auto; gap:40px;">
                            ${detailProject.technologies.map(t=>{
                                const valueMatch = t.match(/value="([^"]*)"/)
                                const value = valueMatch ? valueMatch[1] : ''
                                return t.replace(/(<i[^>]*>)(.*?)(<\/i>)/,`$1<span style=" margin-left:10px; font-size:20px;text-transform:capitalize;font-weight:normal;font-style:normal;">${value}</span>$3`)
                            }).join('')}

                           </div >    
                        </div>
                    </div>      
                </div>
             </div>
             <div style="max-width: 900px; margin: 0 auto;">
                <p class="px-6 px-md-5 p-" style="text-align: justify;overflow-wrap: break-word;word-wrap: break-word;" >${detailProject.description}</p>
             </div>
        </div>`
 }else{
    detailList.innerHTML = `<div style="display:flex;flex-direction:column;text-align:center;max-width:100vw;max-height:100vh;"><h1>Project not defined!!!</h1><img src="/asssets/idk-i-don't-know.gif" style="max-width:50vw;max-height:50vh;display:flex;align-self:center;" ></div>`
 }
}
showDetail()
console.log(detailProject)


