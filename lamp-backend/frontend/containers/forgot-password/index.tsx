'use client';

import Link from "next/link";
import Image from "next/image";
import { useState, ChangeEvent } from "react";
import { PATH } from '@/constants';
import { usePathname } from "next/navigation";
import { sign } from "@/services/api";
import { signIn } from "next-auth/react";
import Input from "@/components/atoms/input";
import Button from "@/components/atoms/button";
import BotAlert from '@/components/BotAlert'
import { forgotPassword } from '@/services/api';

const ForgotPassword = () => {
    const [email, setEmail] = useState<string>("");
    const [emailError, setEmailError] = useState('');
    const [isSentMail, setIsSentMail] = useState<boolean>(false);
    const [passwordError, setPasswordError] = useState('');
    const [alert, setAlert] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');
    const [variant, setVariant] = useState('');
    const pathname = usePathname();

    const bgColor = pathname.includes("admin") ? '#f6f6f6' : '#E7F8FC';
    const isAdmin = pathname.includes("admin")? true : false;

    const init = async () => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                setEmailError('Please input the valid mail!')
            } else {
                const data = await forgotPassword(email);
                if (data) {
                    setEmailError('');
                    setEmail('');
                    setIsSentMail(true);
                    setAlertMessage('Sent! Please check the mail inbox!');
                    setVariant('success');
                    setAlert(true);
                }
            }
        }


    const handleResetPassword = async () => {
        init();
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
                    <Button className='bg-[#004d5f] text-white w-full h-[60px] mt-[51px] rounded-xl flex justify-center mx-auto items-center my-4 font-noto font-bold text-lg' label="パスワードをお忘れの方" onClick={() => {}} />
                        { isSentMail ?
                            <div>
                                <p className="font-noto font-normal text-[14px] text-[#444444] mt-[30px]">パスワード変更手続きのメールを送信しました。</p>
                                <p className="font-noto font-normal text-[14px] text-[#444444]">内容をご確認ください。</p>
                                <Link href="/sign-in" className='rounded-[100px] max-w-[340px] flex justify-center h-[48px] py-[14px] bg-[#00A6CB] mt-[33px] mx-auto text-white font-medium md:text-sm'>ログイン画面へ戻る</Link>
                            </div>:
                            <div>
                                <p className="font-noto font-normal text-[14px] text-[#444444] mt-[30px]">パスワード変更手続きのメールをお送りいたします。</p>
                                <p className="font-noto font-normal text-[14px] text-[#444444]">ユーザー名またはメールアドレスをご入力ください。</p>
                                <div className='w-full bg-white rounded-[10px] px-[50px] py-[60px] mt-[30px]'>
                                    <Input className="text-[#444444]" type="text" label="ユーザー名またはメールアドレス" name="email-input" placeholder="" value={email} setValue={setEmail} />
                                    <Button className='rounded-[100px] min-w-[340px] flex justify-center h-[48px] py-[14px] bg-[#00A6CB] mt-[48px] mx-auto text-white font-medium md:text-sm' label="新しいパスワードを取得する" onClick={() => handleResetPassword()} />
                                </div>
                            </div>
                        }
                    <p className='mt-[76px] flex m-auto items-center justify-center text-xs font-noto font-normal text-[#A6B3B5] mb-10'>© 2024 MEOツール All rights reserved.</p>
                </div>

            </div>
            <BotAlert message={alertMessage} show={alert} setShow={setAlert} variant={variant} />
        </div>
    )
}


export default ForgotPassword;