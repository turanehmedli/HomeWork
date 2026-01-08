const container = document.getElementById('container')
const messageBox = document.getElementById('messages')


const getTodoBy =async(id)=>{
    try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)

        if(res.ok){
            const data = await res.json()
            console.log(data)
            toDataId(data)
        }

    } catch (error) {
        console.error(error)
    }
}

const toDataId = (data)=>{
    
        const div = document.createElement('div')
        const h2 = document.createElement('h2')
        const p = document.createElement('p')

        h2.innerText=data.title
        p.innerText=`completed: ${data.completed}`

        div.classList.add('border','p-3','flex','flex-col','gap-5')

        div.append(h2,p)
        container.append(div)
    
}


window.onload = function () {
  const params = new URLSearchParams(window.location.search)
  const urlId = params.get('id')

  const storedId = sessionStorage.getItem('selectedId')

  if (!urlId) {
    messageBox.innerText = 'No ID available'
    return
  }

  if (!storedId || urlId !== storedId) {
    messageBox.innerText = 'ID not found (does not match the session)'
    return
  }

  
  getTodoBy(urlId)
}
