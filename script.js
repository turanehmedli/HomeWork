const INemail = document.getElementById('INemail')
const Inpassword = document.getElementById('Inpassword')
const LBTN = document.getElementById('LBTN')

const LoginUser = async (userData)=>{
    try {
    const res = await fetch('https://ilkinibadov.com/api/b/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(userData)
    })

    if (res.ok) {
      const data = await res.json()

      sessionStorage.setItem('accessToken', data.accessToken)
      sessionStorage.setItem('refreshToken', data.refreshToken)

      window.open('http://127.0.0.1:5500/home.html','_blank')
    } else {
      alert('Email or Password is incorrect')
    }
  } catch (err) {
    console.error(err)
  }
}

LBTN.addEventListener('click', async () => {
  
  const userData = {
    email: INemail.value,
    password: Inpassword.value
  }

  console.log(userData)
  
    LoginUser(userData)
})
