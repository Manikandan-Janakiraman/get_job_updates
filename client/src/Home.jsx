import { Link } from "react-router-dom"
import Header from "./components/Header"
import Footer from "./components/Footer"
import Banner from "./components/Banner"
import Category from "./components/Category"
import TopCompanies from "./components/TopCompanies"
import Blogs from "./components/Blogs"
import Review from "./components/Review"
import Featured from "./components/Featured"


const Home = () => {
  return (
    <>
      
          
          <Banner/>
          <Category/>
          <Featured/>
          <TopCompanies/>
          <Review/>
          {/* <Blogs/> */}
         

    </>
  )
}
export default Home