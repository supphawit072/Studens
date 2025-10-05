// app/dashboard/DashboardPageClient.tsx

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'  // ใช้ useRouter จาก next/navigation
import { changePassword } from '../actions/userActions'
// นำเข้าไอคอน (สมมติว่าคุณได้ติดตั้ง heroicons หรือใช้ไอคอน SVG)
// ตัวอย่าง: import { KeyIcon, UserIcon, ArrowLeftIcon } from '@heroicons/react/24/outline'

export default function DashboardPageClient({ session }: { session: any }) {
  const [oldPassword, setOldPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmNewPassword, setConfirmNewPassword] = useState('')
  const [message, setMessage] = useState('')
  const [isSuccess, setIsSuccess] = useState(false) // เพิ่ม state สำหรับจัดการสีข้อความ
  const router = useRouter()

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage('')
    setIsSuccess(false)

    if (!oldPassword || !newPassword || !confirmNewPassword) {
      setMessage('⚠️ กรุณากรอกรหัสผ่านทั้งหมด')
      return
    }

    if (newPassword !== confirmNewPassword) {
      setMessage('🚫 รหัสผ่านใหม่ไม่ตรงกัน')
      return
    }
    
    // เพิ่มการตรวจสอบความยาวรหัสผ่าน (ตัวอย่าง)
    if (newPassword.length < 8) {
      setMessage('🔑 รหัสผ่านใหม่ต้องมีความยาวอย่างน้อย 8 ตัวอักษร')
      return
    }

    if (!session?.user?.id) {
      setMessage('🚨 ไม่พบผู้ใช้ หรือเซสชันหมดอายุ')
      return
    }

    const response = await changePassword(session.user.id, oldPassword, newPassword)

    if (response.success) {
      setMessage('✅ เปลี่ยนรหัสผ่านสำเร็จ! คุณปลอดภัยแล้ว')
      setIsSuccess(true)
      setOldPassword('')
      setNewPassword('')
      setConfirmNewPassword('')
    } else {
      setMessage(`❌ ${response.message}`)
      setIsSuccess(false)
    }
  }

  const handleGoBack = () => {
    router.push('/')  // ไปที่หน้า /
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-4 sm:p-8">
      
      {/* ส่วน Header และข้อมูลผู้ใช้ */}
      <div className="w-full max-w-2xl bg-white shadow-xl rounded-xl p-6 mb-8 transform transition duration-500 hover:shadow-2xl">
        <h1 className="text-3xl font-extrabold text-gray-800 border-b pb-2 mb-4 flex items-center">
          {/* สมมติมี UserIcon */}
          {/* <UserIcon className="w-8 h-8 mr-3 text-blue-500" /> */}
          <span className='text-blue-600'>Dashboard</span> ผู้ใช้
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-600">
          <p className="p-2 bg-blue-50 rounded-lg">
            <span className="font-semibold text-blue-600">ยินดีต้อนรับ:</span> {session?.user?.username}
          </p>
          <p className="p-2 bg-indigo-50 rounded-lg">
            <span className="font-semibold text-indigo-600">บทบาท:</span> {session?.user?.role}
          </p>
        </div>
      </div>

      {/* ส่วนเปลี่ยนรหัสผ่าน (Card) */}
      <div className="w-full max-w-md bg-white shadow-2xl rounded-xl p-8 transform transition duration-500 hover:scale-[1.01]">
        <h2 className="text-2xl font-bold text-gray-700 mb-6 flex items-center border-b pb-3">
          {/* สมมติมี KeyIcon */}
          {/* <KeyIcon className="w-6 h-6 mr-2 text-red-500" /> */}
          ตั้งค่า: เปลี่ยนรหัสผ่าน
        </h2>
        
        <form onSubmit={handleChangePassword} className="space-y-6">
          
          {/* Input Old Password */}
          <div>
            <label htmlFor="oldPassword" className="block text-sm font-medium text-gray-700 mb-1">รหัสผ่านเดิม</label>
            <input
              id="oldPassword"
              type="password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150"
              required
            />
          </div>

          {/* Input New Password */}
          <div>
            <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 mb-1">รหัสผ่านใหม่</label>
            <input
              id="newPassword"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150"
              required
            />
          </div>

          {/* Input Confirm New Password */}
          <div>
            <label htmlFor="confirmNewPassword" className="block text-sm font-medium text-gray-700 mb-1">ยืนยันรหัสผ่านใหม่</label>
            <input
              id="confirmNewPassword"
              type="password"
              value={confirmNewPassword}
              onChange={(e) => setConfirmNewPassword(e.target.value)}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150"
              required
            />
          </div>

          {/* ปุ่มเปลี่ยนรหัสผ่าน (Gradient Button with Hover Effect) */}
          <button
            type="submit"
            className="w-full py-3 mt-4 text-lg font-semibold text-white rounded-lg 
                       bg-gradient-to-r from-blue-500 to-indigo-600 
                       shadow-md shadow-blue-300 
                       hover:from-blue-600 hover:to-indigo-700 
                       hover:shadow-lg hover:shadow-blue-400 
                       transition duration-300 ease-in-out transform hover:scale-[1.02]
                       focus:outline-none focus:ring-4 focus:ring-blue-300"
          >
            เปลี่ยนรหัสผ่าน
          </button>
        </form>

        {/* ข้อความแจ้งเตือน (Message) */}
        {message && (
          <div className={`mt-6 p-3 rounded-lg text-sm font-medium ${
            isSuccess 
              ? 'bg-green-100 text-green-700 border border-green-300' 
              : 'bg-red-100 text-red-700 border border-red-300'
          } transition duration-300 ease-in-out`}>
            {message}
          </div>
        )}
        
        {/* ปุ่มย้อนกลับ (Outlined Button) */}
        <button
          onClick={handleGoBack}
          className="w-full mt-6 py-2 border border-gray-300 text-gray-600 rounded-lg 
                     hover:bg-gray-100 hover:border-gray-400
                     transition duration-200 ease-in-out flex items-center justify-center"
        >
          {/* สมมติมี ArrowLeftIcon */}
          {/* <ArrowLeftIcon className="w-5 h-5 mr-2" /> */}
          ย้อนกลับไปหน้าหลัก
        </button>
      </div>
    </div>
  )
}