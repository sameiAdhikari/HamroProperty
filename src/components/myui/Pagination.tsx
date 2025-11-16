"use client";
import { updateCurrentPage } from "@/lib/features/pageNavigationSlice";
import { RootState } from "@/lib/store";
import { GrNext, GrPrevious } from "react-icons/gr";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "../ui/button";
import { RefObject } from "react";

function Pagination({
  totalProperties,
}: // productDisplayRef,
{
  totalProperties: number;
  // productDisplayRef: RefObject<HTMLDivElement | null>;
}) {
  const currentPage = useSelector(
    (store: RootState) => store.pageNavigation.currentPage
  );
  const itemsPerPage = useSelector(
    (store: RootState) => store.pageNavigation.itemsPerPage
  );
  const dispatch = useDispatch();
  const totalPages = Math.ceil(totalProperties / itemsPerPage);

  const onPageChange = (page: number) => {
    dispatch(updateCurrentPage(page));
    // productDisplayRef.current?.scrollTo(0, 0);
    window.scrollTo(0, 0);
  };
  const getPageNumbers = () => {
    // debugger;
    if (totalPages <= itemsPerPage) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const halfVisible = Math.floor(itemsPerPage / 2);
    let startPage = currentPage - halfVisible;
    let endPage = currentPage + itemsPerPage - halfVisible - 1;
    if (startPage < 1) {
      startPage = 1;
      endPage = itemsPerPage;
    } else if (endPage > totalPages) {
      endPage = totalPages;
      startPage = totalPages - itemsPerPage + 1;
    }
    return Array.from(
      { length: endPage - startPage + 1 },
      (_, i) => startPage + i
    );
  };

  const pageNumbes = getPageNumbers();
  return (
    <div className="flex justify-center items-center gap-2 py-4">
      <Button
        variant="outline"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="cursor-pointer hover:bg-chart-2 hover:text-white"
      >
        <GrPrevious />
        Previous
      </Button>
      {pageNumbes.map((page) => {
        return (
          <Button
            key={page}
            variant="outline"
            disabled={page === currentPage}
            className={`${
              currentPage === page ? "bg-chart-2 text-white" : ""
            } cursor-pointer hover:bg-chart-2 hover:text-white`}
            onClick={() => onPageChange(page)}
          >
            {page}
          </Button>
        );
      })}
      <Button
        variant="outline"
        onClick={() => onPageChange(currentPage + 1)}
        className="cursor-pointer hover:bg-chart-2 hover:text-white"
        disabled={currentPage === totalPages}
      >
        Next
        <GrNext />
      </Button>
    </div>
  );
}

export default Pagination;

// more advance
// const getPageNumbers = () => {
//   // if all pages fit, show all
//   if (totalPages <= itemsPerPage) {
//     return Array.from({ length: totalPages }, (_, i) => i + 1);
//   }

//   const pages: (number | string)[] = [];
//   const halfVisible = Math.floor(maxVisiblePages / 2);

//   let startPage = Math.max(2, currentPage - halfVisible);
//   let endPage = Math.min(totalPages - 1, currentPage + halfVisible);

//   // Ensure the visible window always has `maxVisiblePages - 2` slots (since first & last are fixed)
//   if (currentPage <= halfVisible) {
//     startPage = 2;
//     endPage = maxVisiblePages - 1;
//   } else if (currentPage + halfVisible >= totalPages) {
//     startPage = totalPages - maxVisiblePages + 2;
//     endPage = totalPages - 1;
//   }

//   // Always show the first page
//   pages.push(1);

//   // Add left ellipsis if needed
//   if (startPage > 2) {
//     pages.push("...");
//   }

//   // Add the middle page numbers
//   for (let i = startPage; i <= endPage; i++) {
//     pages.push(i);
//   }

//   // Add right ellipsis if needed
//   if (endPage < totalPages - 1) {
//     pages.push("...");
//   }

//   // Always show the last page
//   pages.push(totalPages);

//   return pages;
// };
