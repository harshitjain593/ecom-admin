import React from 'react';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  console.log(currentPage,totalPages,onPageChange,"hello")
  const paginationSize = 5;


  const renderPagination = () => {
    const paginationItems = [];

    // First button
    paginationItems.push(
      <li key="first" className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
        <button className="page-link" onClick={() => onPageChange(1)}>First</button>
      </li>
    );

    // Previous button
    paginationItems.push(
      <li key="prev" className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
        <button className="page-link" onClick={() => onPageChange(currentPage - 1)}>{"<"}</button>
      </li>
    );

    // Page items
    const startPage = Math.max(1, currentPage - Math.floor(paginationSize / 2));
    const endPage = Math.min(totalPages, startPage + paginationSize - 1);

    for (let i = startPage; i <= endPage; i++) {
      paginationItems.push(
        <li key={i} className={`page-item ${i === currentPage ? 'active' : ''}`}>
        
          <button className="page-link" onClick={() => onPageChange(i)}>{i}</button>
        </li>
      );
    }

    // Next button
    paginationItems.push(
      <li key="next" className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
        <button className="page-link" onClick={() => onPageChange(currentPage + 1)}>{">"}</button>
      </li>
    );

    // Last button
    paginationItems.push(
      <li key="last" className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
        <button className="page-link" onClick={() => onPageChange(totalPages)}>Last</button>
      </li>
    );

    return paginationItems;
  };

  return (
    <nav aria-label="Page navigation example">
      <ul className="pagination justify-content-center">
        {renderPagination()}
      </ul>
    </nav>
  );
};

export default Pagination;
