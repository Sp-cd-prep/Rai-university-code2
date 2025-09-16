import React from 'react'
import ThemeToggle from './ThemeToggle'
import FirstComp from './FirstComp'
import SecondComp from './SecondComp'
import YouTubeEmbed from './YouTubeEmbed'

const App = () => {
  return (
    <>
    {/* <ThemeToggle> */}
    <div>App</div>
    <YouTubeEmbed/>
    <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Assumenda fuga illo fugiat sit odio delectus eveniet animi molestiae, deserunt est asperiores iusto magnam vero, enim placeat perspiciatis repellat impedit ut velit dolorum architecto qui. Vero ex quas itaque quibusdam totam optio et, sed distinctio magnam autem porro nulla esse, nostrum perferendis quo recusandae quisquam, assumenda voluptate asperiores modi nemo quod repudiandae! Quaerat sit mollitia dignissimos consectetur vitae impedit eligendi fugit.</p>
    {/* </ThemeToggle> */}
    {/* <FirstComp/>
    <SecondComp/> */}
    </>
  )
}

export default App





// import React, { useEffect } from "react";

// const App = () => {
//   useEffect(() => {
//     const dataList = async () => {
//       try {
//         const res = await fetch("https://gorest.co.in/public/v2/users");
//         if (!res) {
//           console.error("http error");
//         }
//         const data = await res.json();
//         data.map((user) => {
//           console.log(`Name: ${user.name},Email: ${user.email}`);
//         });
//       } catch (error) {
//         console.error("error fetching data",error.message);
//       }
//     };
//     dataList();
//   },[]);
//   return (
//   <div>
// <h1>Data list</h1>
//   </div>
//   )
// };

// export default App;
