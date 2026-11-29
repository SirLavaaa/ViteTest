import './style.css'

const list = document.getElementById('post-list')
const form = document.getElementById('posts-form')
const input = document.getElementById('posts-input')

async function getPosts()
{
  const response = await fetch('http://localhost:3000/posts')
  return response.json()
}

async function createPosts(title)
{
  const response = await fetch('http://localhost:3000/posts', {
    method: 'POST',
    headers:{
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({title, views: 0})
  })
  return response.json() 
}

async function patchPosts(id, title) {
  const response =  await fetch(`http://localhost:3000/posts/${id}`, {
    method: 'PATCH',
    headers:{
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({title})
  })
  return response.json() 
}

async function deletePosts(id)
{
    const response = await fetch(`http://localhost:3000/posts/${id}`, {
    method: "DELETE"
  })
  return response.ok
}

async function loadPosts()
{
  const posts = await getPosts()
  list.innerHTML = ''
  posts.forEach(renderPosts)
}

function renderPosts(post)
{
  const item = document.createElement('li')
  item.textContent = post.title
  list.appendChild(item)

  item.addEventListener('click', () => {
   if (!item.querySelector('button')) {
      const delBtn = document.createElement('button')
      delBtn.textContent = '🗑️'
      item.appendChild(delBtn)
      
      delBtn.addEventListener('click', async () =>{
       await deletePosts(post.id)
       await loadPosts()
      })
    }
})

  item.addEventListener('click', (e) => {
   if (!item.querySelector('form')) {
      const patchForm = document.createElement('form')
      const patchInput = document.createElement('input')
      const patctBtn = document.createElement('button')
      
      patctBtn.type = 'submit'
      patchInput.placeholder = 'Enter new title...'
      patctBtn.textContent = 'patch'
      
      item.appendChild(patchForm)
      patchForm.appendChild(patchInput)
      patchForm.appendChild(patctBtn)

      patchForm.addEventListener('submit', async (e) => {
        e.preventDefault()
        await patchPosts(post.id, patchInput.value)
        await loadPosts()
      })
    }
  }) 
} 

form.addEventListener('submit', async (e) => {
  e.preventDefault()
  const title = input.value
  await createPosts(title)
  input.valie = ''
  await loadPosts()
})

loadPosts()
