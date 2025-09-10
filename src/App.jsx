import { useState, useEffect } from 'react'
import "./App.css"

function App() {
  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState([]);
  const [post, setPost] = useState(null);

  const fetchData = async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts');
      const data = await response.json();
      setPosts(data);
    } catch (error) {
      console.error(error)
    } finally {
      setTimeout(() => {
        setLoading(false)
      }, 1000)
    }
  }

  const handlePostBody = async (e) => {
    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${e.currentTarget.id}`);
      const data = await response.json();
      setPost(data);
    } catch (error) {
      console.error(error);
    }
  }

  const handleBack = () => {
    setPost(null);
  }

  useEffect(() => {
    fetchData();
  })

  return (
    <section className='p-8'>
      {
        post ?
          <div>
            <div className='flex justify-center mb-4'>
              <button onClick={handleBack} className='px-4 py-1 rounded bg-red-500 hover:bg-red-600 transition-all text-white'>Back</button>
            </div>
            <div className='flex flex-col items-center text-center space-y-2'>
              <h1 className='text-2xl font-bold'>{post.title}</h1>
              <p>{post.body}</p>
            </div>
          </div>
          :
          loading ?
            <div className='h-screen flex justify-center items-center'>
              <div className='animate-spin rounded-full h-4 w-4 border-b-2 mr-3'></div>
              <p className='text-lg'>Loading...</p>
            </div>
            :
            <div className='flex flex-col items-center'>
              {
                posts.map((post) => (
                  <div id={post.id} key={post.id} onClick={handlePostBody} className='max-w-3xl px-4 py-2 border rounded my-2 flex justify-between items-center bg-white hover:bg-gray-200 transition-all cursor-pointer'>
                    <div>
                      <h1 className='text-2xl font-bold'>{post.title}</h1>
                      <p className='line-clamp-1 pe-8'>{post.body}</p>
                    </div>
                    <div>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                        <path fill-rule="evenodd" d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0M4.5 7.5a.5.5 0 0 0 0 1h5.793l-2.147 2.146a.5.5 0 0 0 .708.708l3-3a.5.5 0 0 0 0-.708l-3-3a.5.5 0 1 0-.708.708L10.293 7.5z" />
                      </svg>
                    </div>
                  </div>
                ))
              }
            </div>
      }
    </section>
  )
}

export default App
