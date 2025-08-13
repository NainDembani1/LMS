import { createContext,useState,useEffect } from "react";
import { dummyCourses } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import {humanizeDuration} from "humanize-duration"

export const AppContext = createContext()

export const AppContextProvider = (props) =>{
 
    const currency = import.meta.env.VITE_CURRENCY

    const [allCourses, setAllCourses] = useState([])
    const [isEducator, setIsEducator] = useState(true)
    const [enrolledCourses, setEnrolledCourses] = useState([])

    const navigate = useNavigate()

    // Fetch All Courses
    const fetchAllCourse = async () =>{
        setAllCourses(dummyCourses)
    }

    // fetch user enrolled courses
    const fetchUserEnrolledCourses=async()=>{
         setEnrolledCourses(dummyCourses)
    }
    
    useEffect(() => {
        fetchAllCourse()
        fetchUserEnrolledCourses()
    }, [])
    
    
    // function to claculate average rating of course
    const calculateRating = (course) =>{
       if(course.courseRatings.length === 0){
        return 0;
       }
       let totalRating =0
        course.courseRatings.forEach(rating =>{
            totalRating +=rating.rating
        })
        return totalRating / course.courseRatings.length

    }

    // function to claculate Chapter time
    
    const calculateChapterTime = (chapter) =>{
        let time = 0
        chapter.chapterContent.map((lecture)=>time +=lecture.lectureDuration)
        return humanizeDuration(time * 60 * 1000,{units:["h","m"]})
    }

    // function to claculate Course Duration
 const calculateCourseDuration = (course) => {
  let time = 0;

  course.courseContent.forEach(chapter => {
    chapter.chapterContent.forEach(lecture => {
      time += lecture.lectureDuration || 0;
    });
  });

  return humanizeDuration(time * 60 * 1000, {
    units: ["h", "m"],
    round: true
  });
};

    // function to claculate No of Lectures in the Course
    const calculateNoOfLecture = (course)=>{
        let totalLectures =0
        course.courseContent.forEach(chapter => {
            if(Array.isArray(chapter.chapterContent)){
                totalLectures +=chapter.chapterContent.length
            }
        })
        return totalLectures;
    }
 
    const value ={
           currency,allCourses,navigate,calculateRating,isEducator,setIsEducator,
           calculateNoOfLecture,calculateCourseDuration,calculateChapterTime,
           enrolledCourses,fetchUserEnrolledCourses
    }

    return(
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}