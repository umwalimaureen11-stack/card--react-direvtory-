import React, { forwardRef } from 'react';

const EmployeeCard = forwardRef(({ employee }, ref) => {
  const { id, name, email, phone, website, company } = employee;

  return (
    <div 
      ref={ref}
      className="employee-card bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 p-6 border border-gray-100"
      data-employee-id={id}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
          {name.charAt(0).toUpperCase()}
        </div>
        <span className="text-sm font-medium text-gray-500">ID: #{id}</span>
      </div>
      
      <h3 className="text-xl font-bold text-gray-800 mb-2">{name}</h3>
      
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-gray-600">
          <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
          </svg>
          <a href={`mailto:${email}`} className="hover:text-blue-600 transition-colors truncate">
            {email}
          </a>
        </div>
        
        <div className="flex items-center gap-2 text-gray-600">
          <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
          </svg>
          <a href={`tel:${phone}`} className="hover:text-blue-600 transition-colors">
            {phone}
          </a>
        </div>
        
        <div className="flex items-center gap-2 text-gray-600">
          <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4.083 9h1.946c.089-1.546.383-2.97.837-4.118A6.004 6.004 0 004.083 9zM10 2a8 8 0 100 16 8 8 0 000-16zm0 2c-.076 0-.232.032-.465.262-.238.234-.497.623-.737 1.182-.389.907-.673 2.142-.766 3.556h3.936c-.093-1.414-.377-2.649-.766-3.556-.24-.56-.5-.948-.737-1.182C10.232 4.032 10.076 4 10 4zm3.971 5c-.089-1.546-.383-2.97-.837-4.118A6.004 6.004 0 0115.917 9h-1.946zm-2.003 2H8.032c.093 1.414.377 2.649.766 3.556.24.56.5.948.737 1.182.233.23.389.262.465.262.076 0 .232-.032.465-.262.238-.234.498-.623.737-1.182.389-.907.673-2.142.766-3.556zm1.166 4.118c.454-1.147.748-2.572.837-4.118h1.946a6.004 6.004 0 01-2.783 4.118zm-6.268 0C6.412 13.97 6.118 12.546 6.03 11H4.083a6.004 6.004 0 002.783 4.118z" clipRule="evenodd" />
          </svg>
          <a href={`https://${website}`} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">
            {website}
          </a>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-100">
        <p className="text-sm text-gray-500">Company</p>
        <p className="font-semibold text-gray-800">{company?.name || 'N/A'}</p>
      </div>
    </div>
  );
});

EmployeeCard.displayName = 'EmployeeCard';

export default EmployeeCard;

