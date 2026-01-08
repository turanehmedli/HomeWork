const container = document.getElementById('container')

const dataUser = async()=>{
  try {
    
    const res = await fetch(`https://jsonplaceholder.typicode.com/todos`)

    if(res.ok){
      const data =  await res.json()
      console.log(data)
      renderUser(data)
    }

  } catch (error) {
    console.error(error)
  }
}

dataUser()

const renderUser =(data)=>{
    container.innerHTML = ''
    data.forEach(items => {
        const div = document.createElement('div')
        const h2 = document.createElement('h2')
        const h3 = document.createElement('h3')
        const a = document.createElement('a')

        h2.innerText = items.title
        h3.innerText = `Completed: ${items.completed}`

        
        a.classList.add('border','p-3','flex','flex-col','gap-5')

        div.append(h2)
        div.append(h3)
        a.append(div)

        a.addEventListener('click',(e)=>{
          e.preventDefault()
          sessionStorage.setItem('selectedId',items.id)
          window.location.href = `home.html?id=${items.id}`
        })

        container.append(a)
    });
}



