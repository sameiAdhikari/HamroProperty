"use client";
import Opps from "@/components/myui/Opps";
import { properties } from "@/constant/data";
import { RootState } from "@/lib/store";
import { useSelector } from "react-redux";
import Aside from "./Aside";
import CategoryModelBox from "./CategoryModelBox";
import Pagination from "./Pagination";
import { useMemo } from "react";

function PropertyDispaly() {
  const filterByPropertyType = useSelector(
    (store: RootState) => store.filterBy.filterByPropertyType
  );
  const searchQuery = useSelector(
    (store: RootState) => store.propertySearch.searchQuery
  );
  const furnishedStatus = useSelector(
    (store: RootState) => store.filterBy.furnishedStatus
  );
  const currentPage = useSelector(
    (store: RootState) => store.pageNavigation.currentPage
  );
  const itemsPerPage = useSelector(
    (store: RootState) => store.pageNavigation.itemsPerPage
  );
  const minPrice = useSelector((store: RootState) => store.filterBy.minPrice);
  const maxPrice = useSelector((store: RootState) => store.filterBy.maxPrice);
  const searchQueryOptions = useSelector(
    (store: RootState) => store.propertySearch.searchQueryOptions
  );

  // console.log(filterByPropertyType, searchQueryOptions, searchQuery);
  const filteredByPriceResults = useMemo(() => {
    // debugger;
    //filter propeerty based on searchOptions
    const filteredWithSearchOptions =
      searchQueryOptions === "all"
        ? properties
        : properties.filter(
            (property) => property.listingType === searchQueryOptions
          );
    // Filter properties based on search query
    const filteredPropertiesBasedOnQuery =
      searchQuery !== ""
        ? filteredWithSearchOptions.filter((property) => {
            if (
              property.title
                .toLowerCase()
                .includes(searchQuery.toLowerCase()) ||
              property.description
                .toLowerCase()
                .includes(searchQuery.toLowerCase()) ||
              property.category
                .toLowerCase()
                .includes(searchQuery.toLowerCase())
            ) {
              return property;
            }
          })
        : filteredWithSearchOptions;
    // console.log(filteredPropertiesBasedOnQuery.length);
    // Further filter properties based on property type

    const afterFilterByPropertyType =
      filterByPropertyType.length > 0
        ? filteredPropertiesBasedOnQuery.filter((property) =>
            filterByPropertyType.includes(property.category)
          )
        : filteredPropertiesBasedOnQuery;
    // debugger;
    // Further filter properties based on furnished status
    const afterFilterByFurnishedStatus =
      furnishedStatus.length > 0
        ? afterFilterByPropertyType.filter((property) =>
            furnishedStatus.includes(property.furnishedStatus)
          )
        : afterFilterByPropertyType;

    // Filter properties based on minPrice and maxPrice
    const filteredByPrice = () => {
      if (minPrice === null && maxPrice === null) {
        return afterFilterByFurnishedStatus;
      } else {
        if (minPrice === null && maxPrice !== null) {
          return afterFilterByFurnishedStatus.filter(
            (property) => property.price <= maxPrice
          );
        } else if (minPrice !== null && maxPrice === null) {
          return afterFilterByFurnishedStatus.filter(
            (property) => property.price >= minPrice
          );
        } else {
          return afterFilterByFurnishedStatus.filter(
            (property) =>
              property.price >= minPrice! && property.price <= maxPrice!
          );
        }
      }
    };
    const filteredByPriceResults = filteredByPrice();
    return filteredByPriceResults;
  }, [
    searchQuery,
    filterByPropertyType,
    furnishedStatus,
    currentPage,
    itemsPerPage,
    minPrice,
    maxPrice,
    itemsPerPage,
    searchQueryOptions,
  ]);
  const finalFilter =
    filteredByPriceResults.length > itemsPerPage
      ? filteredByPriceResults.slice(
          (currentPage - 1) * itemsPerPage,
          itemsPerPage * currentPage
        )
      : filteredByPriceResults; // current page should be 0 in order to work the logic
  return (
    <div className={`grid grid-cols-[15%_1fr] min-h-[100dvh]`}>
      <Aside />
      {finalFilter.length > 0 ? (
        <div className=" flex flex-col bg-stone-200 text-black   ">
          {/* Sticky header */}
          <div className="sticky top-27 self-start  w-full py-3 px-5 shadow-xl  bg-white z-999">
            <p>
              Showing <strong>{(currentPage - 1) * itemsPerPage + 1}</strong> to{" "}
              <strong>
                {currentPage * itemsPerPage <= filteredByPriceResults.length
                  ? currentPage * itemsPerPage
                  : filteredByPriceResults.length}
              </strong>{" "}
              out of <strong>{filteredByPriceResults.length}</strong> Results
              {searchQuery && (
                <span className="ml-1 text-chart-2 font-bold underline capitalize">
                  for {searchQuery}
                </span>
              )}
            </p>
          </div>
          <div className=" min-h-[90dvh] flex flex-col ">
            <div className="grid grid-cols-3 gap-3 py-4 pl-4 pr-5">
              {finalFilter.map((property) => {
                return (
                  <CategoryModelBox property={property} key={property.id} />
                );
              })}
            </div>
            <Pagination totalProperties={filteredByPriceResults.length} />
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center w-full  bg-stone-50 text-3xl ">
          <Opps />
        </div>
      )}
    </div>
  );
}

export default PropertyDispaly;
