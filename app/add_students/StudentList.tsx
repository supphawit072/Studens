'use client';

import Link from 'next/link';
import { Student } from '@prisma/client';
import React from 'react';
import DeleteStudentButton from '../components/DeleteStudentButton'; // ปรับ path ตามตำแหน่งไฟล์จริง

interface Props {
  students: Student[];
}

export default function StudentList({ students }: Props) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300 p-8">
      <div className="max-w-6xl mx-auto bg-white/90 dark:bg-gray-800/90 backdrop-blur-md p-8 rounded-3xl shadow-2xl transition-colors duration-300">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-10 pb-6 border-b border-gray-200 dark:border-gray-700">
          <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-700 dark:text-indigo-400 drop-shadow-sm tracking-tight text-center sm:text-left">
            รายชื่อนักเรียน 🎓
          </h1>
          <Link
            href="/add_students"
            className="mt-4 sm:mt-0 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-300 dark:focus:ring-indigo-600"
          >
            + เพิ่มนักเรียน
          </Link>
        </div>

        {/* Student list */}
        {students.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {students.map((student) => (
              <div
                key={student.id}
                className="relative bg-white dark:bg-gray-700 rounded-2xl shadow-md p-6 transition duration-300 hover:shadow-2xl hover:scale-[1.02] border border-gray-100 dark:border-gray-600"
              >
                {/* Profile Circle */}
                <div className="absolute -top-6 left-6 w-12 h-12 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold text-lg shadow-md">
                  {student.firstName.charAt(0)}
                </div>

                {/* Name + Actions */}
                <div className="flex items-start justify-between mb-4 mt-6">
                  <div className="space-y-1 flex-grow">
                    <p className="font-bold text-lg text-indigo-600 dark:text-indigo-300">
                      {student.firstName} {student.lastName}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{student.major}</p>
                  </div>
                  <div className="flex space-x-2 flex-shrink-0">
                    <Link
                      href={`/edit_student/${student.id}`}
                      className="px-4 py-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 border border-blue-400 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900 hover:text-blue-800 dark:hover:text-blue-200 transition duration-200"
                    >
                      แก้ไข
                    </Link>
                    <DeleteStudentButton studentId={student.id} />
                  </div>
                </div>

                {/* Info */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-sm text-gray-600 dark:text-gray-300 w-28">📧 อีเมล:</p>
                    <p className="text-gray-700 dark:text-gray-200 break-all">{student.email}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-sm text-gray-600 dark:text-gray-300 w-28">🏫 คณะ:</p>
                    <p className="text-gray-700 dark:text-gray-200">{student.faculty}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-sm text-gray-600 dark:text-gray-300 w-28">📞 เบอร์:</p>
                    <p className="text-gray-700 dark:text-gray-200">{student.phone}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center py-16">
            <p className="text-gray-500 dark:text-gray-400 text-xl font-medium mb-4">
              ยังไม่มีข้อมูลนักเรียนในระบบ 😔
            </p>
            <Link
              href="/add_students"
              className="px-6 py-3 bg-indigo-500 dark:bg-indigo-600 text-white font-semibold rounded-full shadow-lg hover:bg-indigo-600 dark:hover:bg-indigo-700 transition duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            >
              เพิ่มนักเรียนคนแรกเลย 🚀
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
