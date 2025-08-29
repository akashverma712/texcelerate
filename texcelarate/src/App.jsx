import React from 'react'
import InfiniteMenu from './InfiniteMenu'

const items = [
  {
    image: './images/LED_Matrix.jpeg',
  
    title: 'Item 1',
    description: 'This is pretty cool, right?'
  },
  {
    image: 'https://picsum.photos/400/400?grayscale',
    link: 'https://google.com/',
    title: 'Item 2',
    description: 'This is pretty cool, right?'
  },
  {
    image: 'https://picsum.photos/500/500?grayscale',
    link: 'https://google.com/',
    title: 'Item 3',
    description: 'This is pretty cool, right?'
  },
  {
    image: 'https://picsum.photos/600/600?grayscale',
    link: 'https://google.com/',
    title: 'Item 4',
    description: 'This is pretty cool, right?'
  }
];

const App = () => {
  return (
    <div className="h-screen w-full bg-black flex items-center justify-center">
      <InfiniteMenu items={items} />
    </div>
  )
}

export default App
