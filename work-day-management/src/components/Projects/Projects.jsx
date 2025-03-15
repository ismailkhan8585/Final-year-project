import React, { useEffect, useState } from "react";
import "../../index.css";
import { app } from "../Firebase";
import { getFirestore, collection, getDocs } from "firebase/firestore";
import ProjectCard from "../Cards/ProjectCard";
import Footer from "../footer/Footer";

const Projects = () => {
  const [userData, setUserData] = useState([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    getData();
  }, []);

  const searchText = (e) => {
    setFilter(e.target.value);
  };


  const filteredUserData = userData.filter((item) =>
  Object.values(item).some((val) =>
    val?.toString().toLowerCase().includes(filter.toLowerCase())
  )
);

 
  const getData = async () => {
    const db = getFirestore(app);
    const docRef = collection(db, "User");
    const docSnap = await getDocs(docRef); 
    const data = docSnap.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    console.log(data);
    setUserData(data);
  };

  return (
    <>
      <div className=" container  project-m-top text-center" style={{ backgroundColor: '#f5f5f5' }} >
        <div className="row ms-auto">
          <div className="col-12">
            <div className=" d-flex  mb-3 col-6 col-md-4 col-lg-3 mx-auto text-center mt-3">
              <label htmlFor="searchInput" className="d-inline-block fw-bold m-1 form-label h4">
                Search
              </label>
              <input
                id="searchInput"
                type="text"
                className=" rounded-3 form-control"
                value={filter}
                onChange={searchText}
                placeholder="Enter your search term"
                
              />
            </div>
          </div>
          {filteredUserData.map((user) => (
            <div key={user.id} className="col-md-3 p-3 col-sm-6 mb-2 ">
              <ProjectCard user={user} />
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Projects;

// import React, { useEffect, useState } from 'react'
// import "../../index.css"
// import { app } from '../Firebase'
// import { getFirestore, collection, getDocs} from 'firebase/firestore'

// const Projects = () => {
//   const[userData,setuserData]= useState([])
//   useEffect(()=>{

// getdata();
//   },[])

// const getdata = async()=>{
//  const db = getFirestore(app)
// const docRef = collection(db,'User')
// const docSnap = await getDocs(docRef)
// const data = docSnap.docs.map(doc=>({
//   id:doc.id,
//   ...doc.data()
// }))
// console.log(data);
// setuserData(data)

// }

//   return (
//     <div className='project-m-top'>
//    <h2>This is Project page</h2>
//    {
//     userData.map(User=>{
//       return(
//         <div key={User.id}>
//           <p>{User.Usertitle}{User.userDescription}{User.userDepartment}{User.todate}{User.formdate}</p>
//         </div>
//       )
//     })
//    }
//    </div>

//   )
// }

// export default Projects
