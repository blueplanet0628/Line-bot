'use client';

import Link from "next/link";
import Image from "next/image";
import { useState, ChangeEvent } from "react";
import { PATH, STORAGE_KEY } from '@/constants';
import { useLocalStorage } from '@/hooks';
import { usePathname } from "next/navigation";
import { sign } from "@/services/api";
import { signIn } from "next-auth/react";
import Input from "@/components/atoms/input";
import Button from "@/components/atoms/button";
import BotAlert from '@/components/BotAlert'
const SignIn = () => {
    const [access_token, setAccessToken] = useLocalStorage(STORAGE_KEY.ACCESS_TOKEN, undefined);
    const [user_id, setUserID] = useLocalStorage(STORAGE_KEY.USER_ID, undefined);
    const today = new Date;
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [isRemember, setIsRemember] = useState<boolean>(false);
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [alert, setAlert] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');
    const [variant, setVariant] = useState('');
    const pathname = usePathname();

    const bgColor = pathname.includes("admin") ? '#f6f6f6' : '#E7F8FC';
    const isAdmin = pathname.includes("admin")? true : false;

    const handleCheckboxChange = (event: ChangeEvent<HTMLInputElement>) => {
        const { checked } = event.target;
        setIsRemember(checked);
    };


    const onClickSignIn = async (action: string) => {
        if (action == "credentials") {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                setEmailError('Please enter a valid email address.');
            } else {
                setEmailError('');
            }
            if (password.length < 8) {
                setPasswordError('Must be at least 8 characters.');
            } else {
                setPasswordError('');
            }
            if (emailError == "" && passwordError == "") {
                const userInfo: any = await sign(email, password);
                console.log(userInfo, 'userInfo');
                if (userInfo?.accessToken !== undefined) {
                    if (userInfo.message == 'incorrectPassword') {
                        setAlertMessage('Incorrect the Password!');
                        setVariant('error');
                        setAlert(true);
                    } else if (userInfo.message == 'nofound') {
                        setAlertMessage('No found User!');
                        setVariant('error');
                        setAlert(true);
                    } else {
                        setAccessToken(userInfo?.accessToken);
                        setUserID(userInfo?.user?._id);
                        setAlertMessage('Successfully Signed In!');
                        setVariant('success');
                        setAlert(true);
                        setTimeout(() => {
                            window.location.href = PATH.DASHBOARD;
                        }, 2000)
                    }
                }
            }
        }
        if (action == "google") {
            signIn("google")
        }
    }

    return (
        <div className='w-full min-h-screen' style={{ backgroundColor: bgColor }}>
            {emailError != '' && (
                <div className="w-full h-[40px] bg-red-600"><p className="text-white text-[12px] font-normal">{emailError}</p></div>
                )
            }
            <div
                className='w-full lg:max-w-[500px] lg:flex lg:flex-col md:grid md:grid-cols-4 items-center lg:pt-[124px] lg:m-auto lg:px-5'
            >
                <div className='w-full items-center justify-center flex pt-[124px] md:pt-0 md:col-span-1 lg:w-auto lg:bg-transparent lg:min-h-0 md:bg-white md:min-h-screen'>
                    <Image
                        src='/images/auth/logo.png'
                        width={174}
                        height={153}
                        alt="logo"
                        className="lg:w-[174px] lg:h-[153px] md:w-[126px] md:h-[110px] h-[153px] w-[126px]"
                    />
                </div>
                <div className='w-full md:col-span-3 lg:w-full md:min-w-[500px] md:max-w-[500px] mx-auto md:px-0 px-4'>
                    {/* {
                        isAdmin ?
                        <Button className='bg-[#004d5f] text-white w-full mb-10 h-[60px] mt-[51px] rounded-xl flex justify-center mx-auto items-center my-4 font-noto font-bold text-lg' label="管理者ログイン画面" onClick={() => {}} /> :
                        <div className='flex justify-center gap-2 mt-[44px]'>
                            <Button className='bg-[#0085A2] max-w-[236px] sm:min-w-[236px] text-white h-[60px] rounded-t-[10px] font-noto font-bold text-lg flex justify-center' label="メインアカウント" onClick={() => {}}/>
                            <Button className='bg-[#9DD5E1] max-w-[236px] sm:min-w-[236px] text-white h-[60px] rounded-t-[10px] font-noto font-bold text-lg flex justify-center' label="サブアカウント" onClick={() => {}} />
                        </div>
                    } */}
                    <div className='w-full bg-white rounded-[10px] px-[50px] py-[60px] mt-[51px]'>
                        <Input className="" type="text" label="メールアドレス" name="email-input" placeholder="メールアドレス" value={email} setValue={setEmail} />
                        <div className='mt-6'>
                            <Input className="" type="password" label="パスワード" name="password-input" placeholder="パスワード" value={password} setValue={setPassword} />
                        </div>
                        <div className="mt-5 flex justify-between items-center">
                            <div className="flex items-center">
                                <Input
                                    name='remember'
                                    type="checkbox"
                                    value={isRemember}
                                    className="w-[12px] h-[12px]"
                                    tickWidth={5}
                                    setValue={setIsRemember}
                                />
                                <label htmlFor="remember-password" className="pl-2 md:text-xs text-sm font-normal font-noto text-[#A6B3B5]">ログイン状態を保持する</label>
                            </div>
                        </div>
                        <Button className='rounded-[100px] flex justify-center px-[127px] lg:px-[142px] md:px-[127px] h-[48px] py-[14px] bg-[#00A6CB] mt-[48px] mx-auto text-white font-medium md:text-sm' label="ログイン" onClick={() => onClickSignIn("credentials")} />
                    </div>
                    <div className='mt-[30px] md:flex hidden items-center'>
                        <Image src='/images/icons/ic__key.png' width={14} height={10} alt="key_icon" style={{ width: 'auto', height: 'auto' }} />
                        {
                            isAdmin ?
                            <Link href="/admin/forgot-password">
                                <p className='font-noto font-medium lg:text-sm md:text-xs text-[#444444] ml-3'>
                                    パスワードをお忘れの方はこちら
                                </p>
                            </Link> :
                            <Link href="/forgot-password">
                                <p className='font-noto font-medium lg:text-sm md:text-xs text-[#444444] ml-3'>
                                    パスワードをお忘れの方はこちら
                                </p>
                            </Link>
                        }
                    </div>
                    <p className='mt-[76px] flex m-auto items-center justify-center text-xs font-noto font-normal text-[#A6B3B5] mb-10'>© 2024 MEOツール All rights reserved.</p>
                </div>

            </div>
            <BotAlert message={alertMessage} show={alert} setShow={setAlert} variant={variant} />
        </div>
    )
}


export default SignIn;