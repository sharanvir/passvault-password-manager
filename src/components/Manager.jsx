import React, { useEffect, useState } from 'react'
import Lottie from "lottie-react";
import copy from '/src/lotties/copy.json';
import deleteIcon from '/src/lotties/deleteIcon.json';
import edit from '/src/lotties/edit.json';
import { ToastContainer, toast } from 'react-toastify';
import { Bounce } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';


const Manager = () => {

    const [show, setShow] = useState(false)
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setPasswordArray] = useState([])

    const getPasswords = async () => {
        let req = await fetch("http://localhost:3000/")
        let passwords = await req.json()
        console.log(passwords)
        setPasswordArray(passwords)
    }

    useEffect(() => {
        getPasswords()
    }, [])


    const showPassword = () => {
        setShow(prev => !prev)
    }

    const savePassword = async() => {
        if (form.site.length < 3 || form.username.length < 3 || form.password.length < 3) {
            toast('All fields must be at least 3 characters long ❌', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                progressStyle: { background: "#43209a" },
                transition: Bounce,
            });
        }
        else {
            setPasswordArray([...passwordArray, { ...form, id: uuidv4() }])
            //if any such id already exists, delete it first
            await fetch("http://localhost:3000/", {
                method: "DELETE",
                headers: {"content-type": "application/json"},
                body: JSON.stringify({ id: form.id })})
                
            await fetch("http://localhost:3000/", {
                method: "POST",
                headers: {"Content-type": "application/json"},
                body: JSON.stringify({ ...form, id: uuidv4() })})
            // localStorage.setItem("passwords", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]))
            // console.log(...passwordArray, form)
            setform({ site: "", username: "", password: "" })
            toast('Password Saved Successfully🛡️', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                progressStyle: { background: "#43209a" },
                transition: Bounce,
            })



        }
    }

    const deletePassword = async(id) => {
        console.log('Delete password with id:', id);
        const confirmDelete = window.confirm("Are you sure you want to delete this password?");
        if (!confirmDelete) return;
        const updatedArray = passwordArray.filter((item) => item.id !== id);
        setPasswordArray(updatedArray);
        // localStorage.setItem("passwords", JSON.stringify(updatedArray));
        let res = await fetch("http://localhost:3000/", {
                method: "DELETE",
                headers: {"content-type": "application/json"},
                body: JSON.stringify({  id })})
        toast('Password Deleted Successfully 🧹', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            progressStyle: { background: "#43209a" },
            transition: Bounce,
        });
    }

    const editPassword = (id) => {
        console.log('Editing password with id:', id);
        setform(passwordArray.find((item) => item.id === id))
        setPasswordArray(passwordArray.filter((item) => item.id !== id))
    }

    const copyText = (text) => {
        toast('Copied to clipboard ✔️', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            progressStyle: { background: "#43209a" },
            transition: Bounce,
        });
        navigator.clipboard.writeText(text);
    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    return (

        <div>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition={Bounce}
            />
            <div className="relative bg-scroll inset-0  min-h-screen w-full items-center px-5 py-10 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]">
                <div className="container border-2 flex border-white justify-center items-center max-w-3xl mx-auto p-3 rounded-2xl [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]">
                    <div className='text-white flex flex-col justify-center items-center w-full p-5 m-3 gap-3'>
                        <div className="logo flex items-center justify-center overflow-hidden h-16 gap-4">
                            <img src="/Pass.png" className='h-16 w-auto overflow-hidden' alt="" />
                        </div>
                        <p className='text-center font-semibold'>Guard your passwords. Empower your privacy</p>

                        <input
                            value={form.site}
                            onChange={handleChange}
                            name='site'
                            className='border border-white rounded-full w-full sm:w-[28rem] md:w-[36rem] lg:w-[42rem] px-5 py-2 font-semibold m-3 glowInput'
                            type="text"
                            placeholder='Enter Website URL'
                        />
                        <div className="flex flex-col md:flex-row items-center justify-center gap-4 m-2 font-semibold w-full md:w-auto">
                            <input
                                value={form.username}
                                onChange={handleChange}
                                name='username'
                                className='border border-white rounded-full w-full md:w-[328px] px-5 py-2 glowInput'
                                type="text"
                                placeholder='Enter Username'
                            />

                            <div className="relative w-full md:w-[328px]">
                                <input
                                    value={form.password}
                                    onChange={handleChange}
                                    name='password'
                                    className='border border-white rounded-full w-full px-5 py-2 glowInput'
                                    type={show ? "text" : "password"}
                                    placeholder='Enter Password'
                                />
                                <span className='absolute right-6 top-1/2 -translate-y-1/2 cursor-pointer' onClick={showPassword}>
                                    <img className='eyeimage' src={show ? "/eyeopen.svg" : "/eyeclose.svg"} alt="" />
                                </span>
                            </div>
                        </div>

                        <button
                            onClick={savePassword}
                            className="button flex items-center justify-center gap-2 mt-4 px-6 py-2 md:px-8 md:py-3 
             text-sm md:text-base whitespace-nowrap min-w-[180px] sm:min-w-[220px] md:min-w-[260px] 
             rounded-full"
                        >
                            <lord-icon
                                src="https://cdn.lordicon.com/vjgknpfx.json"
                                trigger="hover"
                                colors="primary:#ffffff,secondary:#ffffff"
                                className="w-6 h-6 md:w-7 md:h-7"
                            ></lord-icon>
                            SAVE PASSWORD
                        </button>
                    </div>
                </div>

                <h1 className='text-white font-semibold text-center p-8'>YOUR PROTECTED PASSWORDS🔐</h1>

                {passwordArray.length === 0 && <div className='password border-2 border-white text-white rounded-2xl p-5 max-w-7xl mx-auto text-center'>No Passwords Added 😒</div>}

                {passwordArray.length != 0 && <div className="password border-2 border-white text-white rounded-2xl p-5 max-w-7xl mx-auto">

                    <div className='sscrollbar overflow-y-auto max-h-97 w-full'>
                        <table className=' w-full mx-auto'>
                            <thead>
                                <tr className='text-center'>
                                    <th className='py-2'>SITE</th>
                                    <th className='py-2'>USERNAME</th>
                                    <th className='py-2'>PASSWORD</th>
                                    <th className='py-2'>ACTIONS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {passwordArray.slice(-10).map((item, index) => {
                                    return (
                                        <tr key={index} className="text-[17px] border-t border-white hover:bg-white/10 transition-colors duration-200">
                                            <td className="text-center w-32 py-2">
                                                <div className="flex justify-center items-center gap-2">
                                                    <a
                                                        href={item.site}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                    >
                                                        {item.site}
                                                    </a>
                                                    <Lottie
                                                        animationData={copy}
                                                        loop={true}
                                                        autoplay={true}
                                                        className="w-14 cursor-pointer hover:scale-120"
                                                        onClick={() => copyText(item.site)}
                                                    />
                                                </div>
                                            </td>
                                            <td className="text-center w-32 py-2">
                                                <div className="flex justify-center items-center gap-2">
                                                    <span>{item.username}</span>
                                                    <Lottie
                                                        animationData={copy}
                                                        loop={true}
                                                        autoplay={true}
                                                        className="w-14 cursor-pointer hover:scale-120"
                                                        onClick={() => copyText(item.username)}
                                                    />
                                                </div>
                                            </td>
                                            <td className="text-center w-32 py-2">
                                                <div className="flex justify-center items-center gap-2">
                                                    <span>{item.password}</span>
                                                    <Lottie
                                                        animationData={copy}
                                                        loop={true}
                                                        autoplay={true}
                                                        className="w-14 cursor-pointer hover:scale-120"
                                                        onClick={() => copyText(item.password)}
                                                    />
                                                </div>
                                            </td>
                                            <td className="text-center w-32 py-2">
                                                <div className="flex justify-center items-center gap-2">
                                                    <Lottie
                                                        animationData={edit}
                                                        loop={true}
                                                        autoplay={true}
                                                        className="w-12 cursor-pointer hover:scale-120"
                                                        onClick={() => { editPassword(item.id) }}
                                                    />
                                                    <Lottie
                                                        animationData={deleteIcon}
                                                        loop={true}
                                                        autoplay={true}
                                                        className="w-17 cursor-pointer scale-140 hover:scale-160"
                                                        onClick={() => { deletePassword(item.id) }}
                                                    />

                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>

                        </table>
                    </div>
                </div>}
            </div>
        </div>
    )
}

export default Manager
