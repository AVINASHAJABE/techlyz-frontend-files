// src/App.jsx
import React from 'react';
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import './App.css';  
import CardList from './components/CardList';
import Featuredjobs from './components/Featuredjobs';
import FreshersJobs from './components/FreshersJobs';
import JobsLocation from './components/JobsLocation';
import cardimage1 from './assets/Mechanical.svg';
import cardimage2 from './assets/Management.svg';
import cardimage3 from './assets/Electrical.svg';
import cardimage4 from './assets/Civil.svg';
import experience from './assets/ui-ux.svg';
import freshers from './assets/desktop.svg';
import Carousel from './components/Carousel';
import EmployerForm from './components/EmployerForm';
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import EmployerLogin from './components/EmployerLogin';
import JobseekerForms from './components/JobseekerForm';
import Navbar2 from './components/Navbar2';
import JobseekerLogin from './components/JobseekerLogin';
import Postajob from './components/Postajob';
import Aboutus from './components/Aboutus';
import Privacypolicy from './components/Privacypolicy';
import Fraudalert from './components/Fraudalert';
import Jobsbyfilter from './components/Jobsbyfilter';
import Carousel1 from './components/Carousel1';
import Jobseekerdashboard from './components/Jobseekerdashboard';
import Jobseekerprofile from './components/Jobseekerprofile';
import ScrollToTop from "./components/ScrollToTop";
import RecentJobs from './components/RecentJobs';
import Employerdashboard from './components/Employerdashboard';
import Resumesearch from './components/Resumesearch';
import Careerguidance from './components/Careerguidance';
import Careerguidance1 from './components/StaticComponents/Careerguidance1';
import Careerguidance2 from './components/StaticComponents/Careerguidance2';
import Careerguidance3 from './components/StaticComponents/Careerguidance3'; 
import Careerguidance4 from './components/StaticComponents/Careerguidance4';
import Careerguidance5 from './components/StaticComponents/Careerguidance5';
import EmployerProfile from './components/EmployerProfile';
import ResumeResult from './components/ResumeResult';
import JobOrientedCourses from './components/JobOrientedCourses';
import TermsOfUse from './components/StaticComponents/TermsOfUse';
import ContactUs from './components/StaticComponents/ContactUs';
import JoinUseNow from './components/StaticComponents/JoinUseNow';
import TechnicalInterview from './components/StaticComponents/TechnicalInterview';
import Aptitude from './components/StaticComponents/Aptitude';
import WalkIn from './components/WalkIn';
import DisplayNewsletters from './components/DisplayNewsletters';
import InterviewTips from './components/interviewtips';
import AllJobs from './components/AllJobs';
import FAQAccordion from './components/FAQAccordion';
import Careerguidancenav from './components/Careerguidancenav';
import TermsAndConditionsJob from './components/TnCJobseeker';
import TermsConditionsEmployer from './components/StaticComponents/TnCEmployer';
import SkillDevelopment from './components/StaticComponents/SkillDevelopment';
import PersonalInterview from './components/StaticComponents/PersonalInterview';
import ContactUsMain from './components/ContactUsMain';
import ThankYouJobseeker from './components/StaticComponents/ThankYouJobseeker';
import ViewJobs from './components/ViewJobs';
import ApplyJob from './components/ApplyJob';
import PrivateRoute from './components/PrivateRoute';
import FAQ from './components/StaticComponents/FAQ';
import ThankYouEmployer from './components/StaticComponents/ThankYouEmployeer';
import ViewNewsletter from './components/ViewNewsletter';
import InterviewTipsTab from './components/InterviewTipsTab';
import ForgotPassword from './components/ForgotPassword';
import ResetPassword from './components/ResetPassword';
import ChangePassword from './components/ChangePassword';
import JobPosted from './components/StaticComponents/JobPosted';
import StudentApplicantsList from './components/StudentApplicantsList';
import ProtectedRoute from './components/ProtectedRoute';
import AllJobsSpecific from './components/AllJobsSpecific';
import EditJob from './components/EditJob';
import EditWalkin from './components/EditWalkin';
import EditJob1 from './components/EditJob1';
import ContactStudent from './components/ContactStudent';
import ResumeSearchModify from './components/ResumeSearchModify';
import AllWalkinSpecific from './components/AllWalkinSpecifics';
import TnCEmployer from './components/TnCEmployer';
import { initGA, logPageView } from "./analytics";
import CommonCourses from './components/CommonCourses';
import AdminPanel from './components/AdminPanel';
import AllJobsSpecificAdmin from './components/AllJobsSpecificAdmin';


// const studentData = [
//   {
//     name: "John Doe",
//     email: "johndoe@example.com",
//     branch: "Computer Science",
//     passingYear: "2024",
//     board: "CBSE",
//     percentage: "85",
//     jobStatus: "Looking for opportunities",
//     skills: ["JavaScript", "React", "Node.js"],
//     education: [
//       { degree: "B.Tech", university: "XYZ University", passingYear: "2024" }
//     ],
//     personalDetails: ["Hardworking", "Team player"],
//     appliedDate: "2025-05-29"
//   },
//   {
//     name: "John Doe",
//     email: "johndoe@example.com",
//     branch: "Computer Science",
//     passingYear: "2024",
//     board: "CBSE",
//     percentage: "85",
//     jobStatus: "Looking for opportunities",
//     skills: ["JavaScript", "React", "Node.js"],
//     education: [
//       { degree: "B.Tech", university: "XYZ University", passingYear: "2024" }
//     ],
//     personalDetails: ["Hardworking", "Team player"],
//     appliedDate: "2025-05-29"
//   },
//   {
//     name: "John Doe",
//     email: "johndoe@example.com",
//     branch: "Computer Science",
//     passingYear: "2024",
//     board: "CBSE",
//     percentage: "85",
//     jobStatus: "Looking for opportunities",
//     skills: ["JavaScript", "React", "Node.js"],
//     education: [
//       { degree: "B.Tech", university: "XYZ University", passingYear: "2024" }
//     ],
//     personalDetails: ["Hardworking", "Team player"],
//     appliedDate: "2025-05-29"
//   },
//   {
//     name: "John Doe",
//     email: "johndoe@example.com",
//     branch: "Computer Science",
//     passingYear: "2024",
//     board: "CBSE",
//     percentage: "85",
//     jobStatus: "Looking for opportunities",
//     skills: ["JavaScript", "React", "Node.js"],
//     education: [
//       { degree: "B.Tech", university: "XYZ University", passingYear: "2024" }
//     ],
//     personalDetails: ["Hardworking", "Team player"],
//     appliedDate: "2025-05-29"
//   },
//   {
//     name: "John Doe",
//     email: "johndoe@example.com",
//     branch: "Computer Science",
//     passingYear: "2024",
//     board: "CBSE",
//     percentage: "85",
//     jobStatus: "Looking for opportunities",
//     skills: ["JavaScript", "React", "Node.js"],
//     education: [
//       { degree: "B.Tech", university: "XYZ University", passingYear: "2024" }
//     ],
//     personalDetails: ["Hardworking", "Team player"],
//     appliedDate: "2025-05-29"
//   },
//   // Add more student objects here...
// ];



const App = () => {
  const location = useLocation();

  useEffect(() => {
    initGA(); // initialize GA once
  }, []);

  useEffect(() => {
    logPageView(location.pathname + location.search); // log every route change
  }, [location]);

  return (
    <div className="app">
      {/* <Navbar />   */}
      
      <ScrollToTop />
      <Navbar2 />
      <Routes>
        {/* Home Page */}
        <Route path="/" element={
          <>
            <Hero />
            <Carousel />
            <Featuredjobs />
            <Carousel1 />
            <RecentJobs />
            <JobOrientedCourses />
            <Jobsbyfilter />
            <div id="careerguidance">
              <Careerguidance />
            </div>
            {/* <CardList  /> */}
            {/* <FreshersJobs /> */}
            {/* <JobsLocation /> */}
          </>
        } />

        {/* Employer Registration Page */}
        <Route path="/employer-registration" element={<EmployerForm />} />
        <Route path="/employer-login" element={<EmployerLogin />} />
        <Route path="/Jobseeker-registration" element={<JobseekerForms />} />
        <Route path="/Jobseeker-login" element={<JobseekerLogin />} />
        <Route path="/aboutus" element={<Aboutus />} />
        <Route path="/fraudalert" element={<Privacypolicy />} />
        <Route path="/privacypolicy" element={<Fraudalert />} />
        <Route path="/courses" element={<CommonCourses />} />
              
        <Route path="/jobseeker-dashboard" element={
          <ProtectedRoute role="jobseeker">
            <Jobseekerdashboard />
          </ProtectedRoute>} />
        <Route path="/jobseeker-profile" element={
          <ProtectedRoute role="jobseeker">
            <Jobseekerprofile />
          </ProtectedRoute>} />
        <Route path="/employer-dashboard" element={
          <ProtectedRoute role="employer">
            <Employerdashboard />
          </ProtectedRoute>} />
        <Route path="/employer-profile" element={
          <ProtectedRoute role="employer">
            <EmployerProfile />
          </ProtectedRoute>} />
        <Route path="/resumesearch" element={
          <ProtectedRoute role="employer">
            <Resumesearch />
          </ProtectedRoute>} />
        <Route path="/postajob" element={
          <ProtectedRoute role="employer">
            <Postajob />
          </ProtectedRoute>} />
        <Route path="/resume-result" element={
          <ProtectedRoute role="employer">
            <ResumeResult />
          </ProtectedRoute>} />

         <Route path="/adminpanel" element={
         <AdminPanel />
          } />  
        
        <Route path="/applyjobs" element={<ApplyJob />} />
        <Route path="/alljobspecificadmin/:employerId" element={<AllJobsSpecificAdmin/>} />
        <Route path="/careerguidance1" element={<Careerguidance1 />} />
        <Route path="/careerguidance2" element={<Careerguidance2 />} />
        <Route path="/careerguidance3" element={<Careerguidance3 />} />
        <Route path="/careerguidance4" element={<Careerguidance4 />} />
        <Route path="/careerguidance5" element={<Careerguidance5 />} />
        {/* <Route path="/forgot-password" element={<ForgotPassword />} /> */}
        <Route path="/forgot-password/:userType" element={<ForgotPassword />} />
        <Route path="/change-password" element={<ChangePassword />} />
        <Route path="/termsofuse" element={<TermsOfUse />} />
        <Route path="/contactus" element={<ContactUs />} />
        <Route path="/joinusnow" element={<JoinUseNow />} />
        <Route path="/technicalinterview" element={<TechnicalInterview />} />
        <Route path="/aptitude" element={<Aptitude />} />
        <Route path="/walkin" element={<ProtectedRoute role="employer">
            <WalkIn />
          </ProtectedRoute>} />
        <Route path="/walkindisplay" element={<DisplayNewsletters />} />
        <Route path="/interviewtips" element={<InterviewTipsTab />} />
        <Route path="/alljobs" element={<AllJobs />} />
        <Route path="/faq" element={<FAQAccordion />} />
        <Route path="/careerguidancenav" element={<Careerguidancenav />} />
        <Route path="/tncjobseeker" element={<TermsAndConditionsJob />} />
        <Route path="/tncemployer" element={<TnCEmployer />} />
        <Route path="/skilldevelopment" element={<SkillDevelopment />} />
        <Route path="/contactusmain" element={<ContactUsMain />} />
        <Route path="/thankyoujobseeker" element={<ThankYouJobseeker />} />
        <Route path="/viewjob/:id" element={<ViewJobs />} />
        <Route path="/faqtechlyz" element={<FAQ />} />
        <Route path="/thankyouemployer" element={<ThankYouEmployer />} />
        <Route path="/newsletter/view/:id" element={<ViewNewsletter />} />
        <Route path="/jobposted" element={<JobPosted />} />
        <Route path="/alljobspecific" element={<AllJobsSpecific />} />
        <Route
          path="/job-applicants/:jobId"
          element={
            <StudentApplicantsList />
          }
        />
        <Route path="/editjob/:jobId" element={<EditJob1/>} />
        <Route path="/editwalkin/:walkinId" element={<EditWalkin />} />
        <Route path="/contactStudent" element={<ContactStudent />} />
        <Route path="/walkinspecific" element={<AllWalkinSpecific />} />
        <Route path="/resume-search-modify" element={<ResumeSearchModify />} />



        
        {/* <Route path="/reset-password/:token" element={<ResetPassword />} /> */}
        <Route path="/reset-password/:userType/:token" element={<ResetPassword />} />
        {/* <Route path="/reset-password/:userType/:token" element={<ResetPassword />} /> */}
        {/* <Route path="/reset-password/:userType/:token" element={<ResetPassword />} /> */}



        {/* <Route path="/personalinterview" element={<PersonalInterview />} /> */}
        
        
        
      </Routes>
      <Footer />
    </div>
  );
};
export default App;