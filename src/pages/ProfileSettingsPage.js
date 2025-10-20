import React, { useState } from 'react'
import { Camera, Save } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const ProfileSettingsPage = ({profilePic, handleImageChange, setFormDetails, formDetails=[], onSave}) => {
  const [passwordMatch, setPasswordMatch] = useState(true);
  const navigate = useNavigate();

console.log(formDetails)
  // personal information array list
  const personalInfoFormList =[
    {
      label:'full name',
      type: 'text',
      id: 'name',
      placeholder:'enter full name here...',
      name:'fullName'
    },
    {
      label:'Email',
      type: 'text',
      id: 'email',
      placeholder:'enter email here...',
      name:'email'
    },
    {
      label:'phone number',
      type: 'number',
      id: 'phoneNumber',
      placeholder:'enter phone number here...',
      name:'phoneNumber'
    },
    {
      label:'location',
      type: 'text',
      id: 'location',
      placeholder:'enter your location...',
      name:'location'
    }
  ]

    function handleChange(e) {
    setFormDetails(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  }

    function handleSubmit(e) {
    e.preventDefault();
    if(formDetails.newPassword !== formDetails.confirmPassword){
      setPasswordMatch(false);
    }
    else{
          onSave(formDetails);
          localStorage.setItem("formDetails", JSON.stringify(formDetails));
          navigate("/");
    }
     }
  return (
    
    <form className='m-4 w-4/5 max-lg:w-11/12' onSubmit={handleSubmit}>
    {/* head */}
    <div className='my-4'>
      <h1 className='text-2xl font-bold capitalize'>
        Profile Settings
      </h1>
      <h3 className='font-semibold text-gray-600'>
        Manage your account information and preferences
      </h3>
      </div>

      {/* profile picture */}
      <div className='p-4 border border-gray-600 rounded-md mt-3'>
        <h1 className='font-bold capitalize text-lg'>
          profile picture
        </h1>
        <h3 className='font-semibold text-gray-600'>
          Update your profile photo
        </h3>
        <div className='flex gap-2 items-center'>
          <img
            src={profilePic}
            alt='profile'
            className="w-28 h-28 rounded-full object-cover"
             />
          <div>
            <div className='flex gap-2 border border-gray-400 p-1 px-2 rounded-md w-fit cursor-pointer'>
            <Camera />
            <input
              type="file"
              accept='.jpg, .png, .gif'
              id="profile-photo"
              className="hidden"
              onChange={handleImageChange}
            />
            <label
              htmlFor="profile-photo"
              className='border-none font-semibold cursor-pointer transition-all duration-300 hover:scale-90'
            >
              Change Photo
            </label>
            </div>
            <p className='font-semibold text-gray-600 mt-1 text-sm'>
            JPG,PNG or GIF.Max size 2MB.
            </p>
          </div>
        </div>
      </div>

      {/* perdsonal information */}
      <div className='p-4 border border-gray-600 rounded-md mt-3'>
        <h1 className='text-lg font-bold capitalize'>
          personal information
        </h1>
        <h3 className='font-semibold text-gray-600 mb-3'>
          Update your personal details
        </h3>
        <div className='grid grid-cols-2 gap-5'>
          {personalInfoFormList.map((list,idx)=>{
            return(
              <div key={idx}>
                <label
                htmlFor={list.id}
                className='capitalize'>
                  {list.label}
                </label><br/>
                <input
                  type={list.type}
                  id={list.id}
                  placeholder={list.placeholder}
                  name={list.name}
                  value={formDetails[list.name] || ""}
                  onChange={handleChange}
                  className='border border-black rounded-md w-full p-1 '
                  required
                />
              </div>
            )
          })}
           <div className='col-span-2'>
          <label
            htmlFor='bio'
          >
            bio
          </label><br/>
          <textarea
          id='bio'
          placeholder='enter you bio...'
          name='bio'
          value={formDetails.bio}
          onChange={handleChange}
          className='border border-black rounded-md p-2 w-full '>
          </textarea>
          </div>

        </div>
      </div>

      {/* professional information */}
      <div className='p-4 border border-gray-600 rounded-md mt-3'>
        <h1 className='text-lg font-bold capitalize'>
          professional information
        </h1>
        <h3 className='font-semibold text-gray-600 mb-3'>
          Update your work-related details
        </h3>
        <div className='grid grid-cols-2 gap-5'>
          <div>
          <label htmlFor='hourlyRate'>
            Hourly Rate ($)
          </label><br/>
          <input
           type='number'
           id='hourlyRate'
           placeholder='enter your hourly rate here...'
           name='hourlyRate'
           value={formDetails.hourlyRate}
           onChange={handleChange}
           className='border border-black rounded-md p-2 w-full'
           required
           />
          </div>
          <div>
          <label htmlFor='skills'>
            Skills
          </label><br/>
          <input
           type='text'
           id='skills'
           placeholder='enter your skills here...'
           name='skills'
           onChange={handleChange}
           value={formDetails.skills}
           className='border border-black rounded-md p-2 w-full'
           required
           />
          </div>
        </div>
      </div>


      {/* security information */}
      <div className='p-4 border border-gray-600 rounded-md mt-3'>
      <h1 className='text-lg font-bold capitalize'>security</h1>
      <h3 className='font-semibold text-gray-600 mb-3'>Manage your password and security settings</h3>
      <div className='grid grid-cols-2 gap-5'>
        <div className='col-span-2'>
        <label
         htmlFor='currentPassword'>
          Current Password
        </label><br/>
        <input
         type='password'
         id='currentPassword'
         placeholder='enter current password here...'
         name='currentPassword'
         value={formDetails.currentPassword}
         onChange={handleChange}
         className='border border-black rounded-md p-2 w-full'
         required
         />
         </div>

         <div>
        <label
         htmlFor='newPassword'>
          New Password
        </label><br/>
        <input
         type='password'
         id='newPassword'
         placeholder='enter new password here...'
         name='newPassword'
         value={formDetails.newPassword}
         onChange={handleChange}
         className='border border-black rounded-md w-full p-1 ' />
         </div>

         <div>
        <label
         htmlFor='confirmPassword'>
          confirm password
        </label><br/>
        <input
         type='password'
         id='confirmPassword'
         placeholder='confirm password here...'
         name='confirmPassword'
         value={formDetails.confirmPassword}
         onChange={handleChange}
         className='border border-black rounded-md w-full p-1 ' />
         </div>
        {!passwordMatch && <p className='text-red-600 font-semibold'>New password and confirm password do not match!</p>}
      </div>
      </div>

      <div className='flex gap-3 justify-end mt-4'>
        <div
        className='flex items-center gap-1 cursor-pointer bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-all duration-300'>
          <Save className='w-5 h-5'/>
        <input
          type='submit'
          value='Save Changes'
          className='cursor-pointer'
          
           />
        </div>
      </div>

    </form>
  )
}

export default ProfileSettingsPage