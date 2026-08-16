interface PaginationProps {
  page: number;
  pages: number;
  onPageChange: (page: number) => void;
}

const Pagination = ({ page, pages, onPageChange }: PaginationProps) => {
  if (pages <= 1) return null;

  // Generate page numbers to show
  const getPageNumbers = () => {
    const pageNumbers: (number | string)[] = [];
    const maxVisible = 5;

    if (pages <= maxVisible) {
      // Show all pages if total is small
      for (let i = 1; i <= pages; i++) {
        pageNumbers.push(i);
      }
    } else {
      // Always show first page
      pageNumbers.push(1);

      if (page > 3) {
        pageNumbers.push('...');
      }

      // Show pages around current page
      const start = Math.max(2, page - 1);
      const end = Math.min(pages - 1, page + 1);

      for (let i = start; i <= end; i++) {
        pageNumbers.push(i);
      }

      if (page < pages - 2) {
        pageNumbers.push('...');
      }

      // Always show last page
      pageNumbers.push(pages);
    }

    return pageNumbers;
  };

  return (
    <nav
      style={{
        marginTop: '3rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem',
      }}
      aria-label="Pagination"
    >
      <button
        style={{
          padding: '0.625rem 1rem',
          borderRadius: '0.5rem',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          background: 'rgba(255, 255, 255, 0.05)',
          color: page <= 1 ? 'rgba(255, 255, 255, 0.4)' : '#acff9f',
          fontSize: '0.875rem',
          fontWeight: 500,
          cursor: page <= 1 ? 'not-allowed' : 'pointer',
          transition: 'all 0.2s ease',
        }}
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        onMouseEnter={(e) => {
          if (page > 1) {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
            e.currentTarget.style.borderColor = 'rgba(167, 255, 155, 0.3)';
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
          e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
        }}
      >
        Previous
      </button>

      {getPageNumbers().map((pageNum, idx) =>
        pageNum === '...' ? (
          <span
            key={`ellipsis-${idx}`}
            style={{
              padding: '0.625rem 0.75rem',
              color: 'rgba(255, 255, 255, 0.4)',
              fontSize: '0.875rem',
            }}
          >
            ...
          </span>
        ) : (
          <button
            key={pageNum}
            style={{
              minWidth: '2.5rem',
              padding: '0.625rem 0.75rem',
              borderRadius: '0.5rem',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              background: pageNum === page ? '#acff9f' : 'rgba(255, 255, 255, 0.05)',
              color: pageNum === page ? '#071008' : '#fff',
              fontSize: '0.875rem',
              fontWeight: pageNum === page ? 600 : 500,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
            onClick={() => onPageChange(pageNum as number)}
            onMouseEnter={(e) => {
              if (pageNum !== page) {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.borderColor = 'rgba(167, 255, 155, 0.3)';
              }
            }}
            onMouseLeave={(e) => {
              if (pageNum !== page) {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
              }
            }}
          >
            {pageNum}
          </button>
        )
      )}

      <button
        style={{
          padding: '0.625rem 1rem',
          borderRadius: '0.5rem',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          background: 'rgba(255, 255, 255, 0.05)',
          color: page >= pages ? 'rgba(255, 255, 255, 0.4)' : '#acff9f',
          fontSize: '0.875rem',
          fontWeight: 500,
          cursor: page >= pages ? 'not-allowed' : 'pointer',
          transition: 'all 0.2s ease',
        }}
        disabled={page >= pages}
        onClick={() => onPageChange(page + 1)}
        onMouseEnter={(e) => {
          if (page < pages) {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
            e.currentTarget.style.borderColor = 'rgba(167, 255, 155, 0.3)';
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
          e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
        }}
      >
        Next
      </button>
    </nav>
  );
};

export default Pagination;
