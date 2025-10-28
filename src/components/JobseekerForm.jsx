import React, { useEffect, useState } from 'react';
import './styles/JobseekerForm.css';
import { useNavigate } from 'react-router-dom';
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const BACKEND_LOCAL_URL = import.meta.env.VITE_BACKENDDEV_URL;




const JobseekerForms = () => {

    const navigate = useNavigate();
    const [photo, setPhoto] = useState(null);
    const [cv, setCv] = useState(null);
    const [formdata, setformdata] = useState({
        firstname: '',
        lastname: '',
        emailid: '',
        password: '',
        confirmPassword: '',
        number: '',
        degree: '',
        branch: '',
        passingYear: '',
        board: '',
        percentage: '',
        photo: null,
        cv: null 
    });

    const [isChecked, setIsChecked] = useState(false); // Track checkbox state
    const [submitDisabled, setSubmitDisabled] = useState(true); // Control submit button
    const [errors, setErrors] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    const validateForm = () => {
        const newErrors = {};

        if (!formdata.firstname.trim()) newErrors.firstname = "First Name is required";
        if (!formdata.lastname.trim()) newErrors.lastname = "Last Name is required";
        if (!formdata.emailid.trim()) newErrors.emailid = "EmailId is required.";
        if (!formdata.password) newErrors.password = "Password is required.";
        if (formdata.password !== formdata.confirmPassword) newErrors.confirmPassword = "Passwords do not match.";
        if (!formdata.degree) newErrors.degree = "Degree is required.";
        if (!formdata.branch) newErrors.branch = "Branch  is required.";
        if (!formdata.passingYear) newErrors.passingYear = "PassingYear is required.";
        if (!formdata.board) newErrors.board = "Board is required.";
        if (!formdata.percentage) newErrors.percentage = "Percentage is required.";
        if (!formdata.number) newErrors.number = "Mobile Number is required.";
        if (!isChecked) newErrors.checkbox = "You must accept the terms and conditions.";

        setErrors(newErrors);
        return newErrors;
    };





    // WITHOUT UPLOAD
    // const handleSubmit = async (e) => {
    //     e.preventDefault();
    //     setIsSubmitted(true);


    //     const newErrors = validateForm();
    //     if (Object.keys(newErrors).length > 0) return;


    //     console.log(formdata);
    //     console.log(errors);


    //     try {

    //         const response = await fetch(`${BACKEND_LOCAL_URL}/api/student/formData`, {
    //             method: "POST",
    //             body: JSON.stringify(formdata),
    //             headers: {
    //                 'Content-type': 'application/json'
    //             }
    //         });

    //         const receiveddata = await response.json();
    //         console.log(receiveddata);


    //         if (response.ok) {
    //             navigate('/thankyoujobseeker'); // Redirect to Thank You page
    //         } else {
    //             alert("Registration failed. Please try again.");
    //         }

    //     } catch (error) {
    //         console.error("Error:", error);
    //         alert("An error occurred. Please try again.");
    //     }


    // };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitted(true);

        const newErrors = validateForm();
        if (Object.keys(newErrors).length > 0) return;

        try {
            const finalFormData = new FormData();

            // Append all fields to FormData
            for (const key in formdata) {
                finalFormData.append(key, formdata[key]);
            }

            const response = await fetch(`${BACKEND_LOCAL_URL}/api/student/formData`, {
                method: "POST",
                body: finalFormData,
            });

            const receiveddata = await response.json();
            console.log(receiveddata);

            if (response.ok) {
                navigate('/thankyoujobseeker');
            } else {
                alert("Registration failed. Please try again.");
            }

        } catch (error) {
            console.error("Error:", error);
            alert("An error occurred. Please try again.");
        }
    };


    const handleForm = (e) => {

        // console.log(e.target.value, e.target.name);
        const { name, value, files } = e.target;
        if(files){
            setformdata(prev=> ({...prev, [name]: files[0]}))
        }else{
            setformdata(prev => ({ ...prev, [name]: value }));
        }

    };

    const handleCheckboxChange = (e) => {
        setIsChecked(e.target.checked);
    };




    return (
        <section className="jobseeker-forms-container">
                <form className="seeker-form" onSubmit={handleSubmit}>
                    {/* Basic Details */}
                    <div className="detailswrapper">
                        <h3>Get Started!</h3>
                        <div className=" inline-group">

                            <input type="text" placeholder="First Name*" name="firstname" value={formdata.firstname} onChange={handleForm} className={isSubmitted && errors.firstname ? "input-error" : ""} />
                            {/* {isSubmitted && errors.firstname && <p className="errorr">{errors.firstname}</p>} */}



                            <input type="text" placeholder="Last Name" name="lastname" value={formdata.lastname} onChange={handleForm} className={isSubmitted && errors.lastname ? "input-error" : ""} />
                            {/* {isSubmitted && errors.lastname && <p className="errorr">{errors.lastname}</p>} */}

                        </div>
                        <div className="shorter-fields">
                            <input type="email" placeholder="Email ID*" name="emailid" value={formdata.emailid} onChange={handleForm} className={isSubmitted && errors.emailid ? "input-error" : ""} />
                            {/* {isSubmitted && errors.emailid && <p className="errorr">{errors.emailid}</p>} */}

                            <div className="inline-group">
                                <input type="password" placeholder="Password*" name="password" value={formdata.password} onChange={handleForm} className={isSubmitted && errors.password ? "input-error" : ""} />
                                {/* {isSubmitted && errors.password && <p className="errorr">{errors.password}</p>} */}
                                <input type="password" placeholder="Confirm Password*" name="confirmPassword" value={formdata.confirmPassword} onChange={handleForm} />
                                {isSubmitted && errors.confirmPassword && <p className="errorr">{errors.confirmPassword}</p>}
                            </div>

                            <div className=" inline-group">
                                <input type="tel" placeholder="Mobile Number*" name="number" value={formdata.number} onChange={handleForm} className={isSubmitted && errors.number ? "input-error" : ""} />
                                {/* {isSubmitted && errors.number && <p className="errorr">{errors.number}</p>} */}
                            </div>
                        </div>
                    </div>
                    
                    {/* Qualifications */}
                    <div className="qualification-container">
                        <h3>Highest qualification</h3>
                        <div className="qualification-group">
                            <select name="degree" value={formdata.degree} onChange={handleForm} className={isSubmitted && errors.degree ? "input-error" : ""}>
                                <option value="">Degree*</option>
                                <option value="Masters">Masters</option>
                                <option value="Bachelors">Bachelors</option>
                                <option value="Diploma">Diploma</option>
                            </select>


                            <select name="branch" value={formdata.branch} onChange={handleForm} className={isSubmitted && errors.branch ? "input-error" : ""}>
                                <option value="">Branch*</option>
                                {/* <option value="">Select Job Category</option> */}
                                <option value="IT / Computer Science (CS)">IT / Computer Science (CS)</option>
                                <option value="Aeronautical Engineering">Aeronautical Engineering</option>
                                <option value="Aerospace Engineering">Aerospace Engineering</option>
                                <option value="Agriculture Engineering">Agriculture Engineering</option>
                                <option value="Architecture">Architecture</option>
                                <option value="Arts">Arts</option>
                                <option value="Automobile Engineering">Automobile Engineering</option>
                                <option value="Biomedical Engineering">Biomedical Engineering</option>
                                <option value="Biotechnology">Biotechnology</option>
                                <option value="Broadcast Engineering">Broadcast Engineering</option>
                                <option value="Chemical Engineering">Chemical Engineering</option>
                                <option value="Civil Engineering">Civil Engineering</option>
                                <option value="Commerce (BFSI)">Commerce (BFSI)</option>
                                <option value="Digital Marketing">Digital Marketing</option>
                                <option value="Electrical Engineering">Electrical Engineering</option>
                                <option value="Electronics & Communication Engineering">Electronics & Communication Engineering</option>
                                <option value="Environmental Engineering">Environmental Engineering</option>
                                <option value="Food Technology & Engineering">Food Technology & Engineering</option>
                                <option value="Health Systems Engineering">Health Systems Engineering</option>
                                <option value="Industrial Engineering">Industrial Engineering</option>
                                <option value="Instrumentation Engineering">Instrumentation Engineering</option>
                                <option value="Logistics & Supply Chain Engineering">Logistics & Supply Chain Engineering</option>
                                <option value="Marine Engineering">Marine Engineering</option>
                                <option value="Materials Engineering">Materials Engineering</option>
                                <option value="Mechanical Engineering">Mechanical Engineering</option>
                                <option value="Mechatronics Engineering">Mechatronics Engineering</option>
                                <option value="Media Technology Engineering">Media Technology Engineering</option>
                                <option value="Medical Imaging Engineering">Medical Imaging Engineering</option>
                                <option value="Metallurgical Engineering">Metallurgical Engineering</option>
                                <option value="Mining Engineering">Mining Engineering</option>
                                <option value="Nuclear Engineering">Nuclear Engineering</option>
                                <option value="Oil & Gas Engineering">Oil & Gas Engineering</option>
                                <option value="Petroleum Engineering">Petroleum Engineering</option>
                                <option value="Pharmaceutical Engineering">Pharmaceutical Engineering</option>
                                <option value="Science">Science</option>
                                <option value="Sound Engineering">Sound Engineering</option>
                                <option value="Sports Engineering">Sports Engineering</option>
                                <option value="Supply Chain Engineering">Supply Chain Engineering</option>
                                <option value="Textile Engineering">Textile Engineering</option>


                            </select>
                            {/* {isSubmitted && errors.branch && <p className="errorr">{errors.branch}</p>} */}

                            <select name="passingYear" value={formdata.passingYear} onChange={handleForm} className={isSubmitted && errors.passingYear ? "input-error" : ""}>
                                <option value="">Passing year*</option>
                                {Array.from({ length: 40 }, (_, i) => 1990 + i).map(year => (
                                    <option key={year} value={year}>{year}</option>
                                ))}
                            </select>
                            {/* {isSubmitted && errors.passingYear && <p className="errorr">{errors.passingYear}</p>} */}

                            <input type="text" name="board" value={formdata.board} onChange={handleForm} style={{ width: "150%" }} placeholder='University/Board*' className={isSubmitted && errors.board ? "input-error" : ""} />
                            {/* {isSubmitted && errors.board && <p className="errorr">{errors.board}</p>} */}

                            <input
                                type="tel"
                                placeholder="Agg. Percentage*"
                                name="percentage"
                                value={formdata.percentage}
                                onChange={handleForm}
                                style={{ width: "85%" }}
                                className={isSubmitted && errors.percentage ? "input-error" : ""}
                            />
                            {/* {isSubmitted && errors.percentage && <p className="errorr">{errors.percentage}</p>} */}
                        </div>
                    </div>

                    {/* Technical Skills */}
                    <div className="skillswrapper">
                        <h3>Upload</h3>
                        <div className="skills-group">
                            <label>Upload Photo</label>
                            <input type="file" name="photo" accept="image/*" onChange={handleForm} />
                        </div>
                        <div className="skills-group">
                            <label>Upload CV</label>
                            <input type="file" name="cv" accept=".pdf,.doc,.docx"  onChange={handleForm}/>
                        </div>

                        <div className="remember-me">
                            <input
                                type="checkbox"
                                id="checkboxvalidate"
                                name="checkboxvalidate"
                                checked={isChecked}
                                onChange={handleCheckboxChange}
                            />
                            <label htmlFor="checkboxvalidate">
                                I accept the <a style={{ color: "#4272E8" }} onClick={() => navigate("/tncjobseeker")}>Terms and Conditions</a>
                                {isSubmitted && errors.checkbox && <p className="errorr">{errors.checkbox}</p>}
                            </label>
                        </div>
                    <div className="button-group">

                        <button
                            type="submit"
                            className="btn-submit"
                        >
                            Submit
                        </button>
                    </div>
                    </div>
                </form>
            </section>
    );
};

export default JobseekerForms;
