import React from "react";

interface PaginationProps {
  totalPages: number;
  currentPage: number;
  handlePage: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ totalPages, currentPage, handlePage }: any) => {

  const getPageNumbers = () => {
    const pageNumbers: (number | string)[] = [];
    const maxDisplayPages = 3;
    let startPage = Math.max(currentPage - 1, 1);
    let endPage = Math.min(currentPage + 1, totalPages);

    if (endPage - startPage + 1 < maxDisplayPages) {
      if (startPage === 1) {
        endPage = Math.min(startPage + maxDisplayPages - 1, totalPages);
      } else if (endPage === totalPages) {
        startPage = Math.max(endPage - maxDisplayPages + 1, 1);
      }
    }

    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }

    if (startPage > 1) {
      pageNumbers.unshift(1);
      if (startPage > 2) {
        pageNumbers.splice(1, 0, "..."); // Add ellipsis before the start page
      }
    }

    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        pageNumbers.push("..."); // Add ellipsis after the end page
      }
      pageNumbers.push(totalPages);
    }

    return pageNumbers;
  }

  const handlePrevious = () => {
    if (currentPage > 1) {
      handlePage(currentPage - 1);
    }
  }

  const handleNext = () => {
    if (currentPage < totalPages) {
      handlePage(currentPage + 1);
    }
  }

  const handleLast = () => {
    if (currentPage < totalPages) {
      handlePage(totalPages);
    }
  }

  return (
    <div className="text-[#00A6CB]">
      <ul className="flex items-center justify-between gap-1 whitespace-nowrap">
        {/* <li>
          <button
            className={`flex h-8 min-w-6 items-center justify-center rounded-lg px-2 ${currentPage === 1 ? 'text-gray-400' : 'text-[#00A6CB] hover:bg-[#CAD9DC]'}`}
            onClick={handlePrevious}
            disabled={currentPage === 1}
          >
            Prev
          </button>
        </li> */}

        <div className="flex items-center justify-between gap-1">
          {getPageNumbers().map((number, index) => (
            <li key={index}>
              <button
                className={`flex h-8 min-w-6 items-center justify-center rounded-lg px-1 text-[12px] ${
                  number === currentPage
                    ? 'text-white bg-[#00A6CB] shadow-md'
                    : 'text-[#00A6CB] hover:bg-[#CAD9DC]'
                }`}
                onClick={() => typeof number === 'number' && handlePage(number)}
              >
                {number}
              </button>
            </li>
          ))}
        </div>

        <li>
          <button
            className={`flex h-8 min-w-6 items-center justify-center rounded-lg px-1 ${currentPage === totalPages ? 'text-gray-400' : 'text-[#00A6CB] hover:bg-[#CAD9DC]'}`}
            onClick={handleNext}
            disabled={currentPage === totalPages}
          >
            <img src="/images/icons/button/ic__pagination next.svg" alt="" />
          </button>
        </li>

        <li>
          <button
            className={`flex h-8 min-w-6 items-center justify-center rounded-lg px-1 text-[#004D5F] font-medium text-[10px] font-noto ${currentPage === totalPages ? 'text-gray-400' : 'text-[#00A6CB] hover:bg-[#CAD9DC]'}`}
            onClick={handleLast}
            disabled={currentPage === totalPages}
          >
            最後へ
          </button>
        </li>
      </ul>
    </div>
  );
}

export default Pagination;
