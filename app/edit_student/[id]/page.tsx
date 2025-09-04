import EditStudentForm from '../../components/EditStudentForm';
import { getStudentById } from '../../actions/studentActions';
import Link from 'next/link';

interface Props {
  params: { id: string };
}

export default async function EditStudentPage({ params }: Props) {
  const result = await getStudentById(Number(params.id));

  if (!result.success || !result.data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-white to-indigo-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-500">
        <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md p-10 rounded-3xl shadow-2xl text-center max-w-md border-t-4 border-red-500 animate-fade-in">
          <h1 className="text-3xl font-bold text-red-600 dark:text-red-400 mb-4 drop-shadow-sm">
            ไม่พบข้อมูลนักเรียน 😟
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            กรุณาตรวจสอบลิงก์หรือลองใหม่อีกครั้ง
          </p>
          <Link
            href="/"
            className="inline-block px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-medium rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            ⬅ กลับหน้าหลัก
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-white to-indigo-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-500 p-6">
      <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-md rounded-3xl shadow-2xl p-10 max-w-3xl w-full border-t-4 border-indigo-500 animate-fade-in">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent drop-shadow-sm">
            ✏️ แก้ไขข้อมูลนักเรียน
          </h1>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full shadow hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300"
          >
            ⬅ กลับ
          </Link>
        </div>

        {/* Form */}
        <div className="bg-gray-50/70 dark:bg-gray-900/40 p-6 rounded-2xl shadow-inner">
          <EditStudentForm student={result.data} />
        </div>
      </div>
    </div>
  );
}
